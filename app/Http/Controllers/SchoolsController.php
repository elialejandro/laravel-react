<?php

namespace App\Http\Controllers;

use App\Models\School;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SchoolsController extends Controller
{
    public function index()
    {
        return Inertia::render('schools/index');
    }

    public function store(Request $request)
    {
        $request->validate([
            'school_id' => ['required', 'exists:schools,id'],
        ]);
        $user = Auth::user();

        $user->schools()->attach($request->input('school_id'));

        return response()
            ->json([
                'status'  => 'success',
                'message' => 'Escuela seleccionada correctamente',
            ]);
    }

    public function search(Request $request)
    {
        $search = $request->query('q');

        $data = School::query()
            ->whereLike('name', "%" . $search . "%")
            ->orWhereLike('code', "%" . $search . "%")
            ->take(20)
            ->get();

        return response()
            ->json([
                'status' => 'success',
                'data'   => $data,
            ]);
    }
}
