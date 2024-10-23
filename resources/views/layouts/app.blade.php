<!DOCTYPE html><html lang="en"><head>
    <title>ourja tours - @yield('title')</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">

    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700;900&amp;display=swap" rel="stylesheet">

    <link rel="stylesheet" href="{{ asset('assets/client/fonts/icomoon/style.css') }}">

    <link rel="stylesheet" href="{{ asset('assets/client/css/bootstrap.min.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/client/css/bootstrap-datepicker.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/client/css/jquery.fancybox.min.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/client/css/owl.carousel.min.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/client/css/owl.theme.default.min.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/client/fonts/flaticon/font/flaticon.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/client/css/aos.css') }}">

    <!-- MAIN CSS -->
    <link rel="stylesheet" href="{{ asset('assets/client/css/style.css') }}">
    <style>
      .margin-plus{
        margin-bottom: 200px;
      }
      .container-show-car{
        margin-top: 200px;
      }

        .btn:not(.no-change){
            background-color: #e4364d;
            border: #e4364d;
        }

        .btn:hover:not(.no-change){
            background-color: #e2707f;
        }

        p a {
            color: #e4364d;
        }

        .site-section-down:not(.no-change){
            background-color: #e4364d;
        }

        .number:not(.no-change){
            color: #e4364d;
        }
        .btn-white:hover{
            color: white;
            
        }
        
        .modal {
            display: none;
            position: fixed;
            z-index: 1;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            background-color: rgba(0, 0, 0, 0.4);
        }

        .modal-content {
            background-color: #fefefe;
            margin: 15% auto;
            padding: 20px;
            border: 1px solid #888;
            width: 80%;
            max-width: 400px;
            text-align: center;
        }

        .close {
            color: #aaa;
            float: right;
            font-size: 28px;
            font-weight: bold;
        }

        .close:hover,
        .close:focus {
            color: black;
            text-decoration: none;
            cursor: pointer;
        }

        

       

        
    

        
        
    </style>
  </head>

  <body>

    @session('succes')
        <div class="alert alert-success alert-dismissible fade show" role="alert" id="alert">
            {{session('succes')}}
        </div>
    @endsession
    <div class="site-wrap" id="home-section">

      <div class="site-mobile-menu site-navbar-target">
        <div class="site-mobile-menu-header">
          <div class="site-mobile-menu-close mt-3">
            <span class="icon-close2 js-menu-toggle"></span>
          </div>
        </div>
        <div class="site-mobile-menu-body"></div>
      </div>



      <header class="site-navbar site-navbar-target" role="banner">

        <div class="container">
          <div class="row align-items-center position-relative">

            <div class="col-3">
              <div class="site-logo">
                <a href="{{route('client.index')}}"><img class="w-50" src="{{ asset('assets/img/logow PNG.png') }}" alt="Logo"></a>
                
              </div>
            </div>

            <div class="col-9  text-right">
              
              <span class="d-inline-block d-lg-none"><a href="#" class=" site-menu-toggle js-menu-toggle py-5 "><span class="icon-menu h3 text-black"></span></a></span>

              <nav class="site-navigation text-right ml-auto d-none d-lg-block" role="navigation">
                <ul class="site-menu main-menu js-clone-nav ml-auto ">
                  <li class="active"><a href="{{route('client.index')}}" class="nav-link">Home</a></li>
                  {{-- <li><a href="listing.html" class="nav-link">Listing</a></li> --}}
                  <li><a href="/about" class="nav-link">About</a></li>
                  
                  
                  @guest
                  <li><a href="{{route('client.showLogin')}}" class="nav-link">Login</a></li>
                  @endguest
                  @auth
                  <li><a href="{{route('client.profile')}}" class="nav-link">Profile</a></li>
                  <li><a href="#" id="submitFormLink" class="nav-link">logout</a></li>
                  <form hidden id="myForm" method="POST" action="{{ route('client.logout') }}">
                    @csrf
                  </form>
                  @endauth
                  <li><a href="/contact" class="nav-link">Contact</a></li>
                </ul>
              </nav>
            </div>

            
          </div>
        </div>

      </header>
      
      
      <div  class="hero @yield('hero_type')" style="display: @yield("hero_display",'block') ; background-image: url('{{ asset('assets/client/images/hero_1_a.jpg') }}');">
        @yield('hero')
      </div>
      
      @yield('content')
      
      <footer class="site-footer">
        <div class="container">
          <div class="row">
            <div class="col-lg-3">
              <h2 class="footer-heading mb-4">About Us</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. </p>
              <ul class="list-unstyled social">
                <li><a href="#"><span class="icon-facebook"></span></a></li>
                <li><a href="#"><span class="icon-instagram"></span></a></li>
                <li><a href="#"><span class="icon-twitter"></span></a></li>
                <li><a href="#"><span class="icon-linkedin"></span></a></li>
              </ul>
            </div>
            <div class="col-lg-8 ml-auto">
              <div class="row">
                <div class="col-lg-3">
                  <h2 class="footer-heading mb-4">Quick Links</h2>
                  <ul class="list-unstyled">
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Testimonials</a></li>
                    <li><a href="#">Terms of Service</a></li>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Contact Us</a></li>
                  </ul>
                </div>
                <div class="col-lg-3">
                  <h2 class="footer-heading mb-4">Resources</h2>
                  <ul class="list-unstyled">
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Testimonials</a></li>
                    <li><a href="#">Terms of Service</a></li>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Contact Us</a></li>
                  </ul>
                </div>
                <div class="col-lg-3">
                  <h2 class="footer-heading mb-4">Support</h2>
                  <ul class="list-unstyled">
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Testimonials</a></li>
                    <li><a href="#">Terms of Service</a></li>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Contact Us</a></li>
                  </ul>
                </div>
                <div class="col-lg-3">
                  <h2 class="footer-heading mb-4">Company</h2>
                  <ul class="list-unstyled">
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Testimonials</a></li>
                    <li><a href="#">Terms of Service</a></li>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Contact Us</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div class="row pt-5 mt-5 text-center">
            <div class="col-md-12">
              <div class="border-top pt-5">
                <p>
              <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. -->
              <!-- Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. -->
              </p>
              </div>
            </div>

          </div>
        </div>
      </footer>

    </div>

    <script src="{{ asset('assets/client/js/jquery-3.3.1.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/popper.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/bootstrap.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/owl.carousel.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/jquery.sticky.js') }}"></script>
    <script src="{{ asset('assets/client/js/jquery.waypoints.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/jquery.animateNumber.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/jquery.fancybox.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/jquery.easing.1.3.js') }}"></script>
    <script src="{{ asset('assets/client/js/bootstrap-datepicker.min.js') }}"></script>
    <script src="{{ asset('assets/client/js/aos.js') }}"></script>

    <script src="{{ asset('assets/client/js/main.js') }}"></script>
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
    document.getElementById('submitFormLink').addEventListener('click', function(event) {
        event.preventDefault(); // Prevent the default anchor behavior
        document.getElementById('myForm').submit(); // Submit the form
    });
    </script>
    <script>
      // Get modal element
      var modal = document.getElementById("confirmModal");
  
      // Get button that opens the modal
      var btn = document.getElementById("deleteBtn");
  
      // Get the <span> element that closes the modal
      var span = document.getElementById("closeModal");
  
      // Get the cancel button
      var cancelBtn = document.getElementById("cancelBtn");
  
      // Get the confirm delete button
      var confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
  
      // When the user clicks the button, open the modal
      btn.onclick = function() {
          modal.style.display = "block";
      }
  
      // When the user clicks on <span> (x), close the modal
      span.onclick = function() {
          modal.style.display = "none";
      }
  
      // When the user clicks on the cancel button, close the modal
      cancelBtn.onclick = function() {
          modal.style.display = "none";
      }
  
      // When the user clicks on the confirm delete button, submit the form
      confirmDeleteBtn.onclick = function() {
          // Add your form submission logic here
          
          modal.style.display = "none";
      }
  
      // When the user clicks anywhere outside of the modal, close it
      window.onclick = function(event) {
          if (event.target == modal) {
              modal.style.display = "none";
          }
      }
  </script>


  



</body></html>