<template>
  <main class="auth-page">
    <section class="auth">
      <RouterLink class="auth-logo" to="/"><img src="@/assets/img/logo.png" alt="">EMall</RouterLink>
      <nav aria-label="账号">
        <RouterLink to="/login">登录</RouterLink>
        <RouterLink to="/login/userRegister">注册</RouterLink>
      </nav>
      <RouterView />
      <RouterLink class="home-link" to="/">返回商城首页</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.auth-page { min-height: 100vh; display: grid; place-items: center; background: #faf6f0; }
.auth { box-sizing: border-box; width: min(92vw, 416px); padding: 36px; background: white; border-radius: 16px; box-shadow: 0 12px 50px #62340012; }
.auth-logo { font-size: 29px; font-weight: bold; display: flex; align-items: center; justify-content: center; gap: 9px; color: var(--mall-accent); }
.auth-logo img { width: 42px; }
nav { display: flex; margin: 24px 0; }
nav a { flex: 1; text-align: center; padding: 12px; border-bottom: 2px solid #eee; }
nav .router-link-exact-active { color: var(--mall-accent); border-color: var(--mall-accent); font-weight: bold; }
.home-link { display: block; margin-top: 24px; text-align: center; color: #65605c; font-size: 14px; }
.auth :deep(form) { display: grid; gap: 18px; }
.auth :deep(label .el-input) { margin-top: 7px; }
.auth :deep(form label) { font-size: 14px; }
.auth :deep(button[type="submit"]) { background: var(--mall-accent); color: white; border: 0; }
</style>
