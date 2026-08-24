<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Validation\Rule;

class AcroLeadController extends Controller
{
  public function store(Request $request): JsonResponse
  {
    $rules = [
      'nombre' => ['required', 'string', 'max:120'],
      'telefono' => ['required', 'string', 'regex:/^[0-9]+$/', 'max:20', Rule::unique('leads', 'telefono')],
      'correo' => ['required', 'email', 'max:150', Rule::unique('leads', 'correo')],
      'edad' => ['required', 'integer', 'min:18', 'max:80'],
      'lugar_residencia' => ['required', Rule::in(['Campeche', 'Quintaroo', 'Tabasco', 'Yucatan', 'Otro'])],
      'grado_estudios' => ['required', Rule::in([
        'Secundaria', 'Preparatoria', 'Técnico', 'Licenciatura', 'Maestría', 'Doctorado',
      ])],
      'experiencia_ventas_comisiones' => ['required', Rule::in(['Sí', 'No'])],
      'acepta_privacidad' => ['accepted'],
    ];

    if (config('services.recaptcha.secret')) {
      $rules['recaptcha_response'] = ['required', 'string'];
    }

    $validated = $request->validate($rules, [
      'telefono.unique' => 'Este teléfono ya está registrado.',
      'correo.unique' => 'Este correo ya está registrado.',
      'acepta_privacidad.accepted' => 'Debes aceptar los términos de privacidad.',
    ]);

    if (! empty($validated['recaptcha_response'] ?? null)
      && ! $this->verifyRecaptcha($validated['recaptcha_response'])) {
      return response()->json([
        'message' => 'La verificación captcha falló. Intenta de nuevo.',
      ], 422);
    }

    $cumpleCriterios = $this->cumpleCriterios(
      (int) $validated['edad'],
      $validated['lugar_residencia'],
      $validated['grado_estudios']
    );

    $lead = Lead::create([
      'nombre' => $validated['nombre'],
      'telefono' => $validated['telefono'],
      'correo' => $validated['correo'],
      'edad' => $validated['edad'],
      'ciudad' => $validated['lugar_residencia'],
      'nivel_estudios' => $validated['grado_estudios'],
      'ventas' => $validated['experiencia_ventas_comisiones'],
      'contesto' => 1,
      'calificado' => $cumpleCriterios ? 1 : 0,
      'notas' => 'Landing ACRO - página web',
    ]);

    return response()->json([
      'message' => 'Lead registrado correctamente.',
      'lead_id' => $lead->lead_id,
      'cumple_criterios' => $cumpleCriterios,
      'zoho_url' => config('services.zoho.booking_url'),
    ], 201);
  }

  private function cumpleCriterios(int $edad, string $ciudad, string $gradoEstudios): bool
  {
    $ciudadesValidas = ['Campeche', 'Quintaroo', 'Tabasco', 'Yucatan'];
    $estudiosValidos = ['Técnico', 'Licenciatura', 'Maestría'];

    return $edad >= 25
      && $edad <= 45
      && in_array($ciudad, $ciudadesValidas, true)
      && in_array($gradoEstudios, $estudiosValidos, true);
  }

  private function verifyRecaptcha(string $response): bool
  {
    $secret = config('services.recaptcha.secret');

    if (empty($secret)) {
      return app()->environment('local');
    }

    $verify = Http::asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
      'secret' => $secret,
      'response' => $response,
    ]);

    if (! $verify->ok()) {
      return false;
    }

    return (bool) $verify->json('success');
  }
}
