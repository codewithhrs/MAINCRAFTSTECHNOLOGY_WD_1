*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins', sans-serif;
}

body{
    background:#f8f9fa;
    color:#333;
}

/* HEADER */
header{
    background:#111;
    padding:15px 8%;
    display:flex;
    justify-content:space-between;
    align-items:center;
    position:sticky;
    top:0;
    z-index:1000;
}

.logo{
    color:#fff;
    font-size:22px;
    font-weight:700;
}

nav ul{
    list-style:none;
    display:flex;
    gap:25px;
}

nav ul li{
    position:relative;
}

nav ul li a{
    color:#fff;
    text-decoration:none;
    font-weight:500;
    transition:0.3s;
}

nav ul li a:hover{
    color:#00c6ff;
}

/* DROPDOWN */
.dropdown{
    display:none;
    position:absolute;
    top:30px;
    left:0;
    background:#222;
    border-radius:5px;
    min-width:150px;
}

.dropdown li{
    padding:10px;
}

.dropdown li:hover{
    background:#333;
}

.dropdown-parent:hover .dropdown{
    display:block;
}

/* HERO */
.hero{
    height:90vh;
    background:linear-gradient(to right,#0072ff,#00c6ff);
    display:flex;
    justify-content:center;
    align-items:center;
    text-align:center;
    color:#fff;
    padding:20px;
}

.hero h1{
    font-size:48px;
    margin-bottom:20px;
}

.hero p{
    margin-bottom:30px;
}

.btn{
    padding:12px 30px;
    background:#fff;
    color:#0072ff;
    border-radius:30px;
    text-decoration:none;
    font-weight:600;
    transition:0.3s;
}

.btn:hover{
    background:#111;
    color:#fff;
}

/* FEATURES */
.features{
    padding:80px 8%;
    text-align:center;
}

.features h2{
    margin-bottom:40px;
    font-size:32px;
}

.feature-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
    gap:30px;
}

.card{
    background:#fff;
    padding:30px;
    border-radius:12px;
    box-shadow:0 5px 20px rgba(0,0,0,0.1);
    transition:0.3s;
}

.card:hover{
    transform:translateY(-10px);
}

.card i{
    font-size:40px;
    color:#0072ff;
    margin-bottom:15px;
}

/* FOOTER */
footer{
    background:#111;
    color:#fff;
    text-align:center;
    padding:20px;
}

footer a{
    color:#00c6ff;
    text-decoration:none;
}

footer a:hover{
    text-decoration:underline;
}

/* MOBILE */
.menu-toggle{
    display:none;
    color:#fff;
    font-size:24px;
    cursor:pointer;
}

@media(max-width:768px){
    nav ul{
        position:absolute;
        top:70px;
        left:-100%;
        flex-direction:column;
        background:#111;
        width:100%;
        padding:20px;
        transition:0.3s;
    }

    nav ul.active{
        left:0;
    }

    .menu-toggle{
        display:block;
    }

    .dropdown{
        position:static;
    }

    .dropdown-parent:hover .dropdown{
        display:none;
    }
}
