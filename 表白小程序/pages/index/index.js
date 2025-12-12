// pages/index/index.js
Page({
    data: {
        noBtnStyle: '', // Initial style empty, relies on CSS
        showModal: false,
        windowWidth: 0,
        windowHeight: 0
    },

    onLoad() {
        // Get window dimensions for random calculations
        const sysInfo = wx.getSystemInfoSync();
        this.setData({
            windowWidth: sysInfo.windowWidth,
            windowHeight: sysInfo.windowHeight
        });
    },

    moveNoButton() {
        const { windowWidth, windowHeight } = this.data;

        // Safety margin 
        const margin = 50;
        const maxX = windowWidth - 100; // estimated btn width
        const maxY = windowHeight - 100;

        const x = Math.random() * (maxX - margin) + margin;
        const y = Math.random() * (maxY - margin) + margin;

        // Random rotation
        const rot = (Math.random() - 0.5) * 30;

        this.setData({
            noBtnStyle: `position: fixed; left: ${x}px; top: ${y}px; transform: rotate(${rot}deg); transition: all 0.2s ease; z-index: 10;`
        });
    },

    onYesClick() {
        this.setData({
            showModal: true
        });

        // Confetti is harder to port directly without canvas adapter, 
        // sticking to modal and CSS animations for now as MVP.
        wx.vibrateShort();
    }
})
