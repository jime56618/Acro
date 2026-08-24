<?php

// Pegar en config/services.php dentro del array de retorno:

'recaptcha' => [
    'site_key' => env('RECAPTCHA_SITE_KEY'),
    'secret' => env('RECAPTCHA_SECRET_KEY'),
],

'zoho' => [
    'booking_url' => env('ZOHO_BOOKING_URL'),
],
