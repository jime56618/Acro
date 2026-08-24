<?php

// Pegar en routes/api.php de tu proyecto Laravel:

use App\Http\Controllers\Api\AcroLeadController;

Route::post('/acro/leads', [AcroLeadController::class, 'store']);
