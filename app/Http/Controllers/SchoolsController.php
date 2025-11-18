<?php

namespace App\Http\Controllers;

use App\Models\School;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SchoolsController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();
        $user->loadMissing('schools');

        $query = $user->schools();

        $query->orderBy(
            $request->query('column', 'id'),
            $request->query('direction', 'asc')
        );

        return Inertia::render('schools/index', [
            'schools' => $query->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'school_id' => ['required', 'exists:schools,id'],
        ]);
        $user = Auth::user();

        $user->schools()->attach($request->input('school_id'));

        sleep(2);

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
