<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BranchController;

Route::get('/health', fn () => response()->json([
    'ok' => true,
    'ts' => now()->toIso8601String(),
]));

Route::apiResource('branches', BranchController::class);
