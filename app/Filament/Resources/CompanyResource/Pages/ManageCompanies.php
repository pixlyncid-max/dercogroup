<?php

declare(strict_types=1);

namespace App\Filament\Resources\CompanyResource\Pages;

use App\Domain\Company\Actions\CreateCompanyPages;
use App\Domain\Company\Models\Company;
use App\Domain\Company\Services\CompanySettingsReader;
use App\Filament\Resources\CompanyResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ManageRecords;

class ManageCompanies extends ManageRecords
{
    protected static string $resource = CompanyResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make()
                ->using(function (array $data, string $model): Company {
                    $featuredPath = $data['featured_image_path'] ?? null;
                    $featuredAlt = is_array($data['featured_image_alt'] ?? null)
                        ? $data['featured_image_alt']
                        : ['id' => '', 'en' => ''];
                    unset($data['featured_image_path'], $data['featured_image_alt']);

                    /** @var Company $company */
                    $company = $model::create($data);

                    if ($featuredPath !== null || ($featuredAlt['id'] ?? '') !== '' || ($featuredAlt['en'] ?? '') !== '') {
                        app(CompanySettingsReader::class)->set('featured_image', [
                            'path' => $featuredPath,
                            'alt' => $featuredAlt,
                        ], 'media', $company);
                    }

                    return $company;
                })
                ->after(function (Company $record): void {
                    app(CreateCompanyPages::class)->execute($record);
                }),
        ];
    }
}
