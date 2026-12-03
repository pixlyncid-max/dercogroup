<?php

declare(strict_types=1);

use App\Domain\Company\Enums\CompanyStatus;
use App\Domain\Company\Enums\CompanyTheme;
use App\Domain\Company\Models\Company;
use App\Domain\Company\Resources\CompanyResource;
use App\Domain\Company\Services\CompanySettingsReader;
use App\Domain\Company\Services\SiteCustomizationService;
use App\Domain\Page\Blocks\ContactInfoBlock;
use App\Domain\Page\Blocks\CtaBannerBlock;
use App\Domain\Page\Blocks\OperationListBlock;
use App\Domain\Page\Blocks\ProductListBlock;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;

uses(RefreshDatabase::class);

it('resolves custom featured image and alt text in CompanyResource', function (): void {
    $company = Company::factory()->create([
        'slug' => 'korin-berkat-energy',
        'name' => 'PT Korin Berkat Energy',
        'theme' => CompanyTheme::KorinBerkat,
        'status' => CompanyStatus::Published,
    ]);

    app(CompanySettingsReader::class)->set('featured_image', [
        'path' => 'company-featured/custom-coal.webp',
        'alt' => [
            'id' => 'Foto Tambang Korin Berkat',
            'en' => 'Korin Berkat Mining Photo',
        ],
    ], 'media', $company);

    app()->setLocale('id');
    $resolvedId = (new CompanyResource($company))->toArray(Request::create('/'));
    expect($resolvedId['featured_image_url'])->toBe('/media/company-featured/custom-coal.webp')
        ->and($resolvedId['featured_image_alt'])->toBe('Foto Tambang Korin Berkat');

    app()->setLocale('en');
    $resolvedEn = (new CompanyResource($company))->toArray(Request::create('/'));
    expect($resolvedEn['featured_image_alt'])->toBe('Korin Berkat Mining Photo');
});

it('exposes banner and cta media slots in SiteCustomizationService', function (): void {
    $slots = SiteCustomizationService::mediaSlots();

    expect($slots)->toHaveKeys([
        'hero_fallback',
        'about_banner',
        'products_banner',
        'operations_banner',
        'contact_banner',
        'cta_banner',
    ]);
});

it('exposes image and banner_image fields on page blocks', function (): void {
    $ctaFieldNames = array_column(CtaBannerBlock::fields(), 'name');
    $productFieldNames = array_column(ProductListBlock::fields(), 'name');
    $operationFieldNames = array_column(OperationListBlock::fields(), 'name');
    $contactFieldNames = array_column(ContactInfoBlock::fields(), 'name');

    expect($ctaFieldNames)->toContain('image')
        ->and($productFieldNames)->toContain('banner_image')
        ->and($operationFieldNames)->toContain('banner_image')
        ->and($contactFieldNames)->toContain('banner_image');
});

it('binds scalar text fields without locale suffix in edit-website-page blade', function (): void {
    $blade = file_get_contents(resource_path('views/filament/pages/edit-website-page.blade.php'));

    expect($blade)->toContain('$isTranslatableText = $fType === \'translatable_text\';')
        ->and($blade)->toContain('"formData.{$secKey}.{$fName}"');
});
