<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <header class="navbar">

    <!-- Logo -->
    <div class="logo">
      <div class="logo-icon">🚀</div>

      <div class="logo-text">
        <h2>TaskFlow Pro</h2>
        <span>Task Management</span>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="nav-links">

      <RouterLink to="/" class="nav-link">
        🏠 Dashboard
      </RouterLink>

      <RouterLink to="/tasks" class="nav-link">
        📋 Tasks
      </RouterLink>

      <RouterLink to="/analytics" class="nav-link">
        📊 Analytics
      </RouterLink>

      <RouterLink to="/settings" class="nav-link">
        ⚙️ Settings
      </RouterLink>

    </nav>

    <!-- Right Side -->
    <div class="profile">

      <button class="icon-btn">
        🔔
      </button>

      <button class="icon-btn">
        🌙
      </button>

      <div class="avatar">
        V
      </div>

    </div>

  </header>
</template>

<style scoped>

.navbar{
    display:flex;
    justify-content:space-between;
    align-items:center;

    padding:20px 40px;

    background:#0f172a;

    color:white;
}

.logo{
    display:flex;
    align-items:center;
    gap:14px;
}

.logo-icon{
    width:50px;
    height:50px;

    display:flex;
    justify-content:center;
    align-items:center;

    border-radius:14px;

    background:#2563eb;

    font-size:24px;
}

.logo-text h2{
    margin:0;
    font-size:22px;
}

.logo-text span{
    color:#cbd5e1;
    font-size:13px;
}

.nav-links{
    display:flex;
    gap:18px;
}

.nav-link{
    color:white;
    text-decoration:none;

    padding:10px 16px;

    border-radius:10px;

    transition:.3s;
}

.nav-link:hover{
    background:#1e293b;
}

.router-link-active{
    background:#2563eb;
}

.profile{
    display:flex;
    align-items:center;
    gap:12px;
}

.icon-btn{
    width:42px;
    height:42px;

    border:none;

    border-radius:10px;

    background:#1e293b;

    color:white;

    cursor:pointer;
}

.avatar{
    width:45px;
    height:45px;

    border-radius:50%;

    background:#2563eb;

    display:flex;
    justify-content:center;
    align-items:center;

    font-weight:bold;
}

@media(max-width:900px){

.navbar{
    flex-direction:column;
    gap:20px;
}

.nav-links{
    flex-wrap:wrap;
    justify-content:center;
}

}

</style>