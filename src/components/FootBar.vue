<template>
    <!-- 页脚（简单版） -->
    <footer class="footer">
      <p>{{ $t('copyright') }}</p>
      <p>{{ $t('contact_info') }}<br>{{ $t('email') }} | {{ $t('phone') }}</p>
    </footer>
</template>
<style scoped>
.footer {
  background: #111;
  color: #888;
  text-align: center;
  padding: 60px 20px;
  font-size: 14px;
}
</style>