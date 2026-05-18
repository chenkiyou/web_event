$(function() {
    // 调用 getUserInfo 获取用户的基本信息
    getUserInfo()


    // $('#btnLogout').on('click', function() {
    //     // 提示用户是否确认退出
    //     layer.confirm('确定退出登录?', { icon: 3, title: '提示' }, function(index) {
    //         // 1. 清空本地存储中的 token
    //         localStorage.removeItem('token')
    //         // 2. 重新跳转到登录页面
    //         location.href = '/login.html'
    //         // 关闭 confirm 询问框
    //         layer.close(index)
    //     })
    // })

    // 退出功能 使用的是最新版本的 layer
    $('#btnLogout').on('click', function() {
         layer.confirm('确定退出登录?', {
         icon: 3,
         btn: ['确定', '关闭'] //按钮
      }, function(index){
        // 点击确定的回调
        // 1. 清空本地存储中的 token
        localStorage.removeItem('token')
        // 2. 重新跳转到登录页面
        location.href = '/login.html'
        layer.close(index)
      }, function(index){
        // 点击关闭的回调
        layer.close(index);
      });
    })
});

//获取用户的基本信息
function getUserInfo() {
  $.ajax({
    method: 'GET', 
    url: '/my/userinfo',
    // headers 就是请求头配置对象 (有权限的接口)
    // headers: {
    //     Authorization: localStorage.getItem('token') || ''
    // },
    success: function(res) {
        if (res.code !== 0) {
            return layui.layer.msg('获取用户信息失败！')
        }
        // 调用 renderAvatar 渲染用户的头像
        renderAvatar(res.data)
    },

    // 不论成功还是失败，最终都会调用
    //控制访问权限
    // complete: function(res) {
    //     if (res.responseJSON.code === 1 && res.responseJSON.message === '身份认证失败！') {
    //         // 1. 强制清空 token
    //         localStorage.removeItem('token')
    //         // 2. 强制跳转到登录页面
    //         location.href = '/login.html'
    //     }
    // }
  })
}


function renderAvatar(user) {
    // 1. 获取用户的名称
    var name = user.nickname || user.username

    // 2. 设置欢迎的文本
    $('#welcome').html('欢迎&nbsp;&nbsp;' + name)

    // 3. 按需渲染用户的头像
    if (user.user_pic) {
        // 有图片头像：显示图片，隐藏文字头像
        $('.layui-nav-img')
            .attr('src', user.user_pic)
            .show()

        $('.text-avatar').hide()
    } else {
        // 没有图片头像：隐藏图片，显示文字头像
        $('.layui-nav-img').hide()

        var first = name[0].toUpperCase()

        $('.text-avatar')
            .html(first)
            .css('display', 'inline-block')
    }
}