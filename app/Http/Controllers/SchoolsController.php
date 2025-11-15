<?php

namespace App\Http\Controllers;

use App\Models\School;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SchoolsController extends Controller
{
    public function index()
    {
        return Inertia::render('schools/index');
    }

    public function store()
    {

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
