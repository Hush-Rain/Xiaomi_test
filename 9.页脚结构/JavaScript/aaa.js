window.onload = function () {
    let leftBtn = document.querySelector(".carousel>.leftBtn");//图片左侧后退按钮
    let rightBtn = document.querySelector(".carousel>.rightBtn");//图片右侧前进按钮
    let btnlist = document.querySelectorAll(".carousel>.btnlist>span");//图片下方小圆点按钮
    let imglist = document.querySelectorAll(".carousel>.imglist>a");// 每个图片的a标签
    let order = 0;
    let timer;
    // 设置节流锁
    let lock = false;


    autoPlay();
    function autoPlay() {
        timer = setInterval(() => {
            // 清除所有的图片显示和小圆点高亮
            for (let i = 0; i < imglist.length; i++) {
                imglist[i].classList.remove('show');
                btnlist[i].classList.remove('che');
            }
            // 判断order是否超出了最大限度，再order进行自加
            order == imglist.length - 1 ? order = 0 : order++;
            // 执行对应order的图片显示和小圆点高亮
            imglist[order].classList.add("show");
            btnlist[order].classList.add("che");
        }, 3000);
    }

    // 节流+图片后退函数
    leftBtn.onclick = function () {
        // 检查是否上锁，true为锁住，false为解锁
        if (lock) {
            return;
        }
        // 未锁住时，执行函数，并设置锁为true
        lock = true;
        clearInterval(timer);
        order == 0 ? order = imglist.length - 1 : order--;
        sliding();
        autoPlay();
        // 800ms后，解锁，可以再次点击按钮执行函数
        setTimeout(() => {
            lock = false;
        }, 800);
    }

    // 同理可得
    rightBtn.onclick = function () {
        if(lock){return;}
        lock = true;
        clearInterval(timer);
        order == imglist.length-1 ? order = 0 : order++;
        sliding();
        autoPlay();
        setTimeout(() => {
            lock = false;
        }, 800);
    }

    function sliding() {
        // 清除所有的图片显示和小圆点高亮
        for (let i = 0; i < imglist.length; i++) {
            imglist[i].classList.remove('show');
            btnlist[i].classList.remove('che');
        }
        // 执行对应order的图片显示和小圆点高亮
        imglist[order].classList.add("show");
        btnlist[order].classList.add("che");
    }


}