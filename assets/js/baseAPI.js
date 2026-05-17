// 在每次发起 Ajax 请求之前，先调用这个函数
// 在这个函数中，可以拿到我们给 Ajax 提供的配置对象
$.ajaxPrefilter(function (options) {
    // 在发起真正的 Ajax 请求之前，统一拼接请求的根路径
    options.url = 'https://big-event-vue-api-t.itheima.net' + options.url
})