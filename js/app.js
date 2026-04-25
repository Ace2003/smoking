const { createApp, ref, onMounted, onUnmounted, computed } = Vue;

createApp({
    setup() {
        const isSmoking = ref(false);
        const elapsedTime = ref(0);
        const totalTime = ref(0);
        const cigaretteProgress = ref(0);
        const totalCigarettes = ref(0);
        const smokeParticles = ref([]);
        const statusText = ref('忧郁的男神正在等待...');
        
        let timer = null;
        let smokeTimer = null;
        let particleId = 0;
        const CIGARETTE_DURATION = 30;

        const formatTime = (seconds) => {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        };

        const addSmokeParticle = () => {
            if (!isSmoking.value) return;
            
            const particle = {
                id: particleId++,
                x: Math.random() * 40 - 20,
                y: -Math.random() * 20 - 10,
                active: true
            };
            
            smokeParticles.value.push(particle);
            
            setTimeout(() => {
                smokeParticles.value = smokeParticles.value.filter(p => p.id !== particle.id);
            }, 2500);
        };

        const startSmoking = () => {
            if (cigaretteProgress.value >= 100) {
                resetCigarette();
            }
            
            isSmoking.value = true;
            statusText.value = '忧郁的男神点燃了香烟，烟雾缭绕...';
            
            if (timer) clearInterval(timer);
            
            timer = setInterval(() => {
                elapsedTime.value += 0.1;
                totalTime.value += 0.1;
                cigaretteProgress.value = Math.min(100, (elapsedTime.value / CIGARETTE_DURATION) * 100);
                
                if (cigaretteProgress.value >= 100) {
                    finishCigarette();
                }
            }, 100);

            if (smokeTimer) clearInterval(smokeTimer);
            smokeTimer = setInterval(addSmokeParticle, 300);
        };

        const clickSmoke = () => {
            if (cigaretteProgress.value >= 100) {
                resetCigarette();
                startSmoking();
                return;
            }

            if (!isSmoking.value) {
                startSmoking();
            } else {
                const increment = 3;
                elapsedTime.value += (increment / 100) * CIGARETTE_DURATION;
                cigaretteProgress.value = Math.min(100, cigaretteProgress.value + increment);
                statusText.value = '男神猛吸一口，烟燃得更快了...';
                
                for (let i = 0; i < 3; i++) {
                    setTimeout(() => addSmokeParticle(), i * 100);
                }
            }
        };

        const finishCigarette = () => {
            isSmoking.value = false;
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
            if (smokeTimer) {
                clearInterval(smokeTimer);
                smokeTimer = null;
            }
            totalCigarettes.value++;
            statusText.value = '一根烟抽完了，男神更加忧郁了...';
        };

        const resetCigarette = () => {
            elapsedTime.value = 0;
            cigaretteProgress.value = 0;
            smokeParticles.value = [];
        };

        onUnmounted(() => {
            if (timer) clearInterval(timer);
            if (smokeTimer) clearInterval(smokeTimer);
        });

        return {
            isSmoking,
            elapsedTime,
            totalTime,
            cigaretteProgress,
            totalCigarettes,
            smokeParticles,
            statusText,
            formatTime,
            clickSmoke
        };
    }
}).mount('#app');
