<!DOCTYPE html><html lang="en"><head>

    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
  

    <title>Ourjatours</title>

    <!-- Custom fonts for this template -->
    <link href="{{ asset('assets/vendor/fontawesome-free/css/all.min.css') }}" rel="stylesheet" type="text/css">
    <link href="https://fonts.googleapis.com/css?family=Nunito:200,200i,300,300i,400,400i,600,600i,700,700i,800,800i,900,900i" rel="stylesheet">

    <!-- Custom styles for this template -->
    <link href="{{ asset('assets/css/sb-admin-2.min.css') }}" rel="stylesheet">

    <!-- Custom styles for this page -->
    <link href="{{ asset('assets/vendor/datatables/dataTables.bootstrap4.min.css') }}" rel="stylesheet">

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">

    <style>
        .card {
            border: 1px solid #ced4da; /* Border style */
            border-radius: 0.25rem; /* Rounded corners */
            transition: box-shadow 0.2s; /* Smooth hover effect */
        }

        .card:hover {
            box-shadow: 0 4px 8px rgba(0,0,0,0.1); /* Shadow on hover */
        }

        .form-check-input {
            margin-right: 10px; /* Space between checkbox and label */
        }


        .voiture-info-table td ,.voiture-info-table th{
            white-space: nowrap; /* Prevent text from wrapping */
        }
               
        th.hidden-tr.sorting::before, th.hidden-tr.sorting::after, th.hidden-tr.sorting.sorting_desc::after,th.hidden-tr.sorting.sorting_asc::before{
            display: none !important;
           
        }

        .navbar-nav{
           background: black;
        }

       .navbar {
           background: black;
       } 

       .footer-icon{
           display: flex;
          justify-content: center;
           
       }

       .footer-icon a{
           text-decoration: none;
           padding: 10px;
           color: black;
           font-size: 20px;
       }
       
       .title-hd{
        color: #007bff;
       }

       .custom-img-voiture{
        height: 90%;
        width: 100%;
       }

       
       
    </style>
    @yield('styles')
   



    
</head>

<body id="page-top">

    <!-- Page Wrapper -->
    <div  id="wrapper">

        <!-- Sidebar -->
        <ul  class="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">

            <!-- Sidebar - Brand -->
          

            <!-- Divider -->
            <hr class="sidebar-divider my-0">

            <!-- Nav Item - Dashboard -->
            <li class="nav-item active">
                <a class="nav-link" href="">
                    <i class="fas fa-fw fa-tachometer-alt"></i>
                    <span>Dashboard</span></a>
            </li>

            <!-- Divider -->
            <hr class="sidebar-divider">

            <div class="sidebar-heading">
                Tout sur les voitures
            </div>
          

            <!-- Nav Item - Pages vehicule Menu -->
            <li class="nav-item">
                <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapseTwo" aria-expanded="true" aria-controls="collapseTwo">

                    <i class="fa-solid fa-car"></i>

                    <span>vehicules</span>
                </a>
                <div id="collapseTwo" class="collapse" aria-labelledby="headingTwo" data-parent="#accordionSidebar">
                    <div class="bg-white py-2 collapse-inner rounded">
                        
                        <a class="collapse-item" href="{{route("marques.index")}}">Parc de voiture</a>
                        {{-- <a class="collapse-item" href="Vehicules/categories.html">Categories </a>
                        <a class="collapse-item" href="Vehicules/liste des contrats.html">Liste des contrats </a> --}}

                    </div>
                </div>
            </li>


            <li class="nav-item">
                <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapseOption" aria-expanded="true" aria-controls="collapsePages">
                    <i class="fas fa-fw fa-list"></i>
                    <span>option supplementaire</span>
                </a>
                <div id="collapseOption" class="collapse" aria-labelledby="headingPages" data-parent="#accordionSidebar">
                    <div class="bg-white py-2 collapse-inner rounded">
                        
                       <a class="collapse-item" href="{{route('options.index')}}">All option supplementaire</a>
                       <a class="collapse-item" href="{{route('options.create')}}">Create option </a>
                        
                       
                    </div>
                </div>
            </li>




            <!-- Nav Item -reservations Collapse Menu -->
            <li class="nav-item">
                <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapseUtilities" aria-expanded="true" aria-controls="collapseUtilities">
                    <i class="fa-regular fa-calendar"></i>
                    <span>Reservations
                    </span>
                </a>
                <div id="collapseUtilities" class="collapse" aria-labelledby="headingUtilities" data-parent="#accordionSidebar">
                    <div class="bg-white py-2 collapse-inner rounded">
                        
                        <a class="collapse-item" href="{{route('resirvations.index')}}">Liste reservations</a>
                        {{-- <a class="collapse-item" href="Reservations/Planing.html">Planing</a>
                        <a class="collapse-item" href="Reservations/check disponibilite.html">check disponibilite</a> --}}
                        
                </div>
            </div></li>




                     


                     



            <!-- Divider -->
            <hr class="sidebar-divider">

            <!-- Heading -->
            <div class="sidebar-heading">
                Tout sur les utilisateurs
            </div>

            <!-- Nav Item - Pages Collapse Menu -->
            <li class="nav-item">
                <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapsePages" aria-expanded="true" aria-controls="collapsePages">
                    <i class="fa-solid fa-user-shield"></i>
                    <span>admin</span>
                </a>
                <div id="collapsePages" class="collapse" aria-labelledby="headingPages" data-parent="#accordionSidebar">
                    <div class="bg-white py-2 collapse-inner rounded">
                        
                        
                        <a class="collapse-item" href="{{route('admin.showAdmins')}}">Espace Admin</a>
                        <a class="collapse-item" href="{{route('admin.create')}}">Crée un compte admin</a>
                        
                       
                    </div>
                </div>
            </li>

            <!-- Nav Item - Clients Collapse Menu -->

            <li class="nav-item">
                <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapseclients" aria-expanded="true" aria-controls="collapseclients">
                    <i class="fa-solid fa-users"></i>
                    <span>Clients
                    </span>
                </a>
                <div id="collapseclients" class="collapse" aria-labelledby="headingclients" data-parent="#accordionSidebar">
                    <div class="bg-white py-2 collapse-inner rounded">
                        
                        <a class="collapse-item" href="{{route('clients.showClients')}}">Liste des clients</a>
                        
                        
                        
                </div>
            </div></li>

            
            <!-- Divider -->
            <hr class="sidebar-divider">

            <div class="sidebar-heading">
                autres
            </div>

            <li class="nav-item">
                <a class="nav-link collapsed" href="#" data-toggle="collapse" data-target="#collapseFournisseurs" aria-expanded="true" aria-controls="collapsePages">
                    <i class="fa-solid fa-box"></i>
                    <span>fourniseures</span>
                </a>
                <div id="collapseFournisseurs" class="collapse" aria-labelledby="headingPages" data-parent="#accordionSidebar">
                    <div class="bg-white py-2 collapse-inner rounded">
                        
                        <a class="collapse-item" href="{{route('transactions.index')}}">All Transactions</a>
                        <a class="collapse-item" href="{{route('transactions.create')}}">Add Transactions</a>
                        
                    </div>
                </div>
            </li>



            <!-- Divider -->
            <hr class="sidebar-divider d-none d-md-block">

            

            <!-- Sidebar Toggler (Sidebar) -->
            <div class="text-center d-none d-md-inline">
                <button class="rounded-circle border-0" id="sidebarToggle"></button>
            </div>

            <!-- Sidebar Message -->
            

        </ul>
        <!-- End of Sidebar -->

        <!-- Content Wrapper -->
        <div id="content-wrapper" class="d-flex flex-column">

            <!-- Main Content -->
            <div id="content">

                <!-- Topbar -->
                <nav class="navbar navbar-expand navbar-light  topbar mb-4 static-top shadow">

                    <!-- Sidebar Toggle (Topbar) -->
                    <form class="form-inline">
                        <button id="sidebarToggleTop" class="btn btn-link d-md-none rounded-circle mr-3">
                            <i class="fa fa-bars"></i>
                        </button>
                    </form>

                    <img src="{{ asset('assets/img/logow PNG.png') }}" alt="logo location" width="100px">


                    <!-- Topbar Search -->
                   

                    <!-- Topbar Navbar -->
                    <ul class="navbar-nav ml-auto">

                        <!-- Nav Item - Search Dropdown (Visible Only XS) -->
                        <li class="nav-item dropdown no-arrow d-sm-none">
                            <a class="nav-link dropdown-toggle" href="#" id="searchDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <i class="fas fa-search fa-fw"></i>
                            </a>
                            <!-- Dropdown - Messages -->
                            <div class="dropdown-menu dropdown-menu-right p-3 shadow animated--grow-in" aria-labelledby="searchDropdown">
                                <form class="form-inline mr-auto w-100 navbar-search">
                                    <div class="input-group">
                                        <input type="text" class="form-control bg-light border-0 small" placeholder="Search for..." aria-label="Search" aria-describedby="basic-addon2">
                                        <div class="input-group-append">
                                            <button class="btn btn-primary" type="button">
                                                <i class="fas fa-search fa-sm"></i>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </li>

                        

                        <!-- Nav Item - User Information -->
                        <li class="nav-item dropdown no-arrow">
                            <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                <span class="mr-2 d-none d-lg-inline text-gray-600 small">{{ Auth::user()->prenom  }} {{ Auth::user()->nom  }}</span>
                                <img class="img-profile rounded-circle" src="{{ asset('assets/img/undraw_profile.svg') }}">
                            </a>
                            <!-- Dropdown - User Information -->
                            <div class="dropdown-menu dropdown-menu-right shadow animated--grow-in" aria-labelledby="userDropdown">
                                <a class="dropdown-item" href="{{route('admin.show')}}">
                                    <i class="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i>
                                    Profile
                                </a>
                                {{-- <a class="dropdown-item" href="#">
                                    <i class="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i>
                                    Settings
                                </a> --}}
                               
                                <div class="dropdown-divider"></div>
                                <div class="dropdown-item" href="#" data-toggle="modal" data-target="#logoutModal">
                                    <i class="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i>
                                    <a href="#">Logout</a>
                                </div>
                            </div>
                        </li>

                    </ul>

                </nav>
                <!-- End of Topbar -->
            <!-- Begin Page Content -->
          
            <div class="container-fluid">

                <!-- Page Heading -->
                
        
                <!-- DataTales Example -->
                <div class="card shadow mb-4">
                    <div class="card-header py-3">
                        <h6 class="title-hd m-0 font-weight-bold ">@yield('title')</h6>
                    </div>
                    <div class="card-body">
                        @session('succes')
                        <div class="alert alert-success alert-dismissible fade show" role="alert" id="alert">
                            {{session('succes')}}
                        </div>
                        @endsession
                        @if ($errors->any())
                            <div class="alert alert-danger">
                                <ul class="mb-0">
                                    @foreach ($errors->all() as $error)
                                        <li>{{ $error }}</li>
                                    @endforeach
                                </ul>
                            </div>
                        @endif
                        @yield('content')
                        
                    </div>
                </div>
        
            </div>
            <!-- /.container-fluid -->
        
        </div>
            <!-- End of Main Content -->
                
            <!-- Footer -->
            <footer class="sticky-footer bg-danger">
                

                <div class="container my-auto">
                    <div class="copyright text-center my-auto">
                      <h6 style="color: black;">  <span>Ourjatours © Best Location</span> </h6>
                    </div>
                    
                </div>
            </footer>
            <!-- End of Footer -->

        </div>
        <!-- End of Content Wrapper -->

    </div>
    <!-- End of Page Wrapper -->

    <!-- Scroll to Top Button-->
   

    <!-- Logout Modal-->
    <div class="modal fade" id="logoutModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="exampleModalLabel">Ready to Leave?</h5>
                    <button class="close" type="button" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">×</span>
                    </button>
                </div>
                <div class="modal-body">Select "Logout" below if you are ready to end your current session.</div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" type="button" data-dismiss="modal">Cancel</button>
                    <form method="POST" action="{{route('admin.logout')}}">
                        @csrf
                        <input class="btn btn-primary" type="submit" value="Logout">
                    </form>
                </div>
            </div>
        </div>
    </div>
    

    

   

    

    <!-- Bootstrap core JavaScript-->
    <script src="{{asset('assets/vendor/jquery/jquery.min.js')}}"></script>
    <script src="{{ asset('assets/vendor/bootstrap/js/bootstrap.bundle.min.js') }}"></script>

    <!-- Core plugin JavaScript-->
    <script src="{{ asset('assets/vendor/jquery-easing/jquery.easing.min.js') }}"></script>

    <!-- Custom scripts for all pages-->
    <script src="{{ asset('assets/js/sb-admin-2.min.js') }}"></script>

    <!-- Page level plugins -->
    <script src="{{ asset('assets/vendor/datatables/jquery.dataTables.min.js') }}"></script>
    <script src="{{ asset('assets/vendor/datatables/dataTables.bootstrap4.min.js') }}"></script>

    <!-- Page level custom scripts -->
    <script src="{{ asset('assets/js/demo/datatables-demo.js') }}"></script>
    <script>
        setTimeout(function() {
            const alert = document.getElementById('alert');
            if (alert) {
                alert.classList.remove('show');
                alert.classList.add('fade');
                alert.style.display = 'none'; // Optionally hide it completely
            }
        }, 5000); // Change 5000 to the number of milliseconds you want (e.g., 5000 = 5 seconds)
    </script>
    <script>
        // Bootstrap automatically changes the label when a file is selected.
        $(document).ready(function () {
            bsCustomFileInput.init();
        });
    </script>
    <script src="https://cdn.jsdelivr.net/npm/bs-custom-file-input/dist/bs-custom-file-input.min.js"></script>
    @yield('scripts')



</body></html>