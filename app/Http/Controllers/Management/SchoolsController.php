<?php

namespace App\Http\Controllers\Management;

use App\Http\Controllers\Controller;
use App\Models\School;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SchoolsController extends Controller
{
    public function index(Request $request)
    {

        $query = School::query();

        $query->orderBy(
            $request->query('column', 'id'),
            $request->query('direction', 'asc')
        );


        $schools = $query->paginate(
            perPage: $request->query('page_size', 10),
        );

        return Inertia::render('management/schools/index', [
            'schools' => $schools,
        ]);
    }
}
