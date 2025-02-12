<?php include 'world_it.php'; ?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>WORLD IT SERVICES PVT. LTD.</title>
    <link href="frontend/frontend-assets/css/bootstrap.min.css" rel="stylesheet">
    <link href="frontend/frontend-assets/css/frontend-style.css" rel="stylesheet">
    <!-- Libraries Stylesheet -->
    <link href="frontend/frontend-assets/lib/animate/animate.min.css" rel="stylesheet">
    <link href="frontend/frontend-assets/lib/owlcarousel/assets/owl.carousel.min.css" rel="stylesheet">
    <link href="frontend/frontend-assets/lib/lightbox/css/lightbox.min.css" rel="stylesheet">
</head>
<body>

<!-- Hero Section -->
<?php
$result = mysqli_query($conn, "SELECT * FROM pages WHERE page_name='home' AND section_name='hero'");
$hero = mysqli_fetch_assoc($result);
?>
<div class="container-xxl py-5 bg-primary hero-header mb-5">
    <div class="container my-5 py-5 px-lg-5">
        <div class="row g-5 py-5">
            <div class="col-lg-6 text-center text-lg-start">
                <h1 class="text-white mb-4"><?php echo $hero['content']; ?></h1>
                <a href="#" class="btn btn-light">Free Quote</a>
                <a href="#" class="btn btn-outline-light">Contact Us</a>
            </div>
            <div class="col-lg-6 text-center text-lg-start">
                <img class="img-fluid" src="<?php echo $hero['image_url']; ?>" alt="">
            </div>
        </div>
    </div>
</div>

<!-- About Section -->
<?php
$result = mysqli_query($conn, "SELECT * FROM pages WHERE page_name='home' AND section_name='about'");
$about = mysqli_fetch_assoc($result);
?>
<div class="container-xxl py-5">
    <div class="container px-lg-5">
        <div class="row g-5">
            <div class="col-lg-6">
                <h2 class="mt-2"><?php echo $about['content']; ?></h2>
            </div>
            <div class="col-lg-6">
                <img class="img-fluid" src="<?php echo $about['image_url']; ?>">
            </div>
        </div>
    </div>
</div>

 <!-- JavaScript Libraries -->
 <script src="https://code.jquery.com/jquery-3.4.1.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="frontend/frontend-assets/lib/wow/wow.min.js"></script>
    <script src="frontend/frontend-assets/lib/easing/easing.min.js"></script>
    <script src="frontend/frontend-assets/lib/waypoints/waypoints.min.js"></script>
    <script src="frontend/frontend-assets/lib/owlcarousel/owl.carousel.min.js"></script>
    <script src="frontend/frontend-assets/lib/isotope/isotope.pkgd.min.js"></script>
    <script src="frontend/frontend-assets/lib/lightbox/js/lightbox.min.js"></script>

    <!-- Template Javascript -->
    <script src="frontend/frontend-assets/js/frontend-script.js"></script>

</body>
</html>
