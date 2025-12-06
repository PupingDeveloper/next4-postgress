export default defineNuxtRouteMiddleware((to, from) => {
    const token = useCookie('dreambuddy_token')

    // 1) ถ้าไม่มี token และไม่ใช่หน้า login → บังคับไปหน้า login
    if (!token.value && to.path !== '/auth/login') {
        return navigateTo('/auth/login')
    }

    // 2) ถ้ามี token แล้ว แต่กำลังจะไปหน้า login → เด้งกลับหน้าแรก
    if (token.value && to.path === '/auth/login') {
        return navigateTo('/')
    }

    // 3) ที่เหลือปล่อยผ่าน
})
