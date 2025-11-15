// Galgame 对话系统和游戏逻辑
class Galgame {
    constructor() {
        this.currentStep = 0;
        this.totalSteps = 15;
        this.isChoiceTime = false;
        this.autoPlay = false;
        this.isTyping = false;
        this.gameState = {
            correctChoices: 0,
            totalChoices: 3,
            hasEnded: false
        };
        
        // 角色配置
        this.characters = {
            '凉介': { class: 'ryosuke', color: '#667eea' },
            '春人': { class: 'haruto', color: '#ff9a9e' },
            '悠马': { class: 'yuma', color: '#a8edea' },
            '选择时间': { class: 'ryosuke', color: '#44a08d' },
            'True End': { class: 'ryosuke', color: '#f39c12' }
        };
        
        // 音乐状态
        this.musicEnabled = false;
        this.audioContext = null;
        this.musicOscillators = [];
        this.eutopiaAudio = null;
        
        // 记事本中的选项内容（不是按正确顺序排列）
        this.notebookOptions = [
            "【故事的结局】",
            "【2。】",
            "【这里是虚构和现实的临界点，是这个世界里，你们和我之间的距离最近的地方。】",
            "（咳…咳…）",
            "【我是一个现实世界里的虚构存在。】"
        ];

        // 正确的选择顺序（按选项内容）
        this.correctSequence = [
            "（咳…咳…）",
            "【我是一个现实世界里的虚构存在。】",
            "【2。】",
            "【这里是虚构和现实的临界点，是这个世界里，你们和我之间的距离最近的地方。】",
            "【故事的结局】"
        ];

        // 记录已使用的选项
        this.usedOptions = [];
        this.currentSequenceIndex = 0; // 当前应该选择的正确顺序索引

        // 定义游戏步骤序列
        this.dialogueSequence = [
            {
                character: "旁白",
                text: "最终章",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "旁白",
                text: "A Present For You",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "凉介",
                text: "凉介：啊——哦——呃——\n(>_<)\n听到的话请回答——",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "旁白",
                text: "******",
                expression: "",
                action: null,
                isChoice: true,
                shouldStop: true
            },
            {
                character: "春人", 
                text: "春人：！？\n好像有人在这，我听到声音了！",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "悠马",
                text: "悠马：哇，真的唉，都是除了我们看不到其他人\n你是谁？",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "旁白",
                text: "******",
                expression: "",
                action: null,
                isChoice: true,
                shouldStop: true
            },
            {
                character: "春人",
                text: "春人：你是第几个见到我们的人？",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "旁白",
                text: "******",
                expression: "",
                action: null,
                isChoice: true,
                shouldStop: true
            },
            {
                character: "凉介",
                text: "凉介：等等，你意识到了我们是小说中的人物吗？\n这里究竟是那里？",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "旁白",
                text: "******",
                expression: "",
                action: null,
                isChoice: true,
                shouldStop: true
            },
            {
                character: "春人",
                text: "春人：世界上最近的地方……",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "悠马",
                text: "悠马：那，接下来我们要怎么办？",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "春人",
                text: "春人：现在你也成为虚构的一部分了，能和我们交流了\n你想要什么？",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "旁白",
                text: "********",
                expression: "",
                action: null,
                isChoice: true,
                shouldStop: true
            },
            {
                character: "春人",
                text: "春人：也就是说，这个故事只能结束了吗？",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "悠马",
                text: "悠马：如果故事在读者希望结束的地方结束了，那这本小说就是完美的呢。",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "凉介",
                text: "凉介：故事结束了，就会消散掉。",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "春人",
                text: "春人：虽然现在的我们只是以文字而存在的，但我们的精神确实在这里。\n我们接下来要去的地方……",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "春人",
                text: "春人：那也一定是读者的心里吧！",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "凉介",
                text: "凉介：作为纯粹虚构存在的我们，会以虚构的方式成佛。\n谢谢你能读到这里。再见啦！",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "悠马",
                text: "悠马：再见！",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "春人",
                text: "春人：就此别过啦！",
                expression: "",
                action: null,
                isChoice: false,
                shouldStop: false
            },
            {
                character: "旁白",
                text: "True End",
                expression: "",
                action: "",
                isChoice: false,
                shouldStop: false
            }
        ];
        
        // 选择题的选项和答案
        this.choices = {
            1: {
                question: "你是第几个见到我们的人？",
                options: [
                    { text: "第一个", correct: false },
                    { text: "第二个", correct: true },
                    { text: "第三个", correct: false },
                    { text: "第四个", correct: false }
                ]
            },
            2: {
                question: "你想要什么？",
                options: [
                    { text: "我想要回到现实世界", correct: false },
                    { text: "我想要拯救你们", correct: true },
                    { text: "我想要继续这个故事", correct: false },
                    { text: "我什么都不想要", correct: false }
                ]
            },
            3: {
                question: "引导向终焉的王牌是什么？",
                options: [
                    { text: "笔记本里的5句话", correct: true },
                    { text: "我们的对话", correct: false },
                    { text: "你的选择", correct: false },
                    { text: "这个故事本身", correct: false }
                ]
            }
        };
        
        this.init();
    }
    
    init() {
        this.currentDialogueIndex = 0;
        this.autoPlayEnabled = false;
        this.autoPlayDelay = 3000; // 3秒间隔
        this.autoPlayTimeout = null;
        this.isTyping = false;
        this.typeWriterSpeed = 50;
        this.usedOptions = [];
        this.currentSequenceIndex = 0; // 重置选择顺序索引
        this.inChoiceMode = false;
        this.awaitingNotebookSelection = false;
        
        // 初始化记事本
        this.updateNotebookDisplay();
        
        // 显示初始对话
        this.displayCurrentDialogue();
    }
    
    updateNotebookDisplay() {
        const notebookSentences = document.getElementById('notebook-sentences');
        if (!notebookSentences) return;

        let content = '';
        
        // 显示所有5个句子（按记事本中的顺序显示）
        for (let i = 0; i < this.notebookOptions.length; i++) {
            const isUsed = this.usedOptions.includes(i);
            const style = isUsed ? 'opacity: 0.3;' : '';
            
            content += `<div class="sentence-option" data-index="${i}" style="${style}">
                <span class="sentence-number">${i + 1}.</span>${this.notebookOptions[i]}
            </div>`;
        }
        
        notebookSentences.innerHTML = content;
        
        // 添加点击事件
        const options = document.querySelectorAll('.sentence-option');
        options.forEach(option => {
            option.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.dataset.index);
                // 如果已经使用过，则忽略
                if (!this.usedOptions.includes(index)) {
                    this.handleNotebookSelection(index);
                }
            });
        });
    }
    
    displayCurrentDialogue() {
        if (this.currentDialogueIndex >= this.dialogueSequence.length) return;

        const dialogue = this.dialogueSequence[this.currentDialogueIndex];
        
        // 获取DOM元素
        const dialogueElement = document.getElementById('dialogueText');
        const characterElement = document.getElementById('characterName');
        const characterInfo = document.getElementById('characterExpression');
        const dialogueActions = document.getElementById('dialogueActions');
        const choiceContainer = document.getElementById('choiceContainer');
        
        // 清除之前的点击监听器
        if (this.autoPlayEnabled && this.nextButton) {
            this.nextButton.removeEventListener('click', this.nextDialogueBound);
        }

        // 处理星号选择逻辑
        if (dialogue.shouldStop && dialogue.text.includes('*')) {
            if (this.autoPlayEnabled) {
                this.toggleAutoPlay(); // 自动停止播放
            }
            
            characterElement.textContent = "旁白";
            characterInfo.textContent = "";
            dialogueElement.textContent = dialogue.text;
            dialogueActions.innerHTML = `
                <div style="text-align: center; color: #666; font-style: italic; padding: 10px;">
                    请点击右侧记事本中的句子继续...
                </div>
            `;
            
            // 设置等待状态
            this.awaitingNotebookSelection = true;
            
            // 高亮显示记事本区域
            setTimeout(() => {
                const notebookContainer = document.getElementById('notebook-container');
                if (notebookContainer) {
                    notebookContainer.style.border = '2px solid #4CAF50';
                    notebookContainer.style.backgroundColor = '#f0f8ff';
                }
            }, 500);
            
            return;
        }

        // 检查是否需要显示记事本选择
        if (dialogue.notebookChoice) {
            this.showNotebookChoice();
            return;
        }

        // 显示角色头像
        const characterAvatar = document.querySelector('.character-avatar');
        
        // 清除所有角色头像类
        if (characterAvatar) {
            characterAvatar.className = 'character-avatar';
        }
        
        if (dialogue.character === "True End") {
            characterElement.textContent = "True End";
            characterInfo.textContent = "";
            // True End不需要特殊头像
        } else if (dialogue.character === "凉介") {
            characterElement.textContent = "凉介";
            characterInfo.textContent = dialogue.expression || ">_<";
            if (characterAvatar) characterAvatar.classList.add('ryosuke');
        } else if (dialogue.character === "春人") {
            characterElement.textContent = "春人";
            characterInfo.textContent = dialogue.expression || "！？";
            if (characterAvatar) characterAvatar.classList.add('haruto');
        } else if (dialogue.character === "悠马") {
            characterElement.textContent = "悠马";
            characterInfo.textContent = dialogue.expression || "哇";
            if (characterAvatar) characterAvatar.classList.add('yuma');
        } else if (dialogue.character === "旁白") {
            characterElement.textContent = "旁白";
            characterInfo.textContent = "";
            // 旁白不需要特殊头像
        } else {
            characterElement.textContent = dialogue.character;
            characterInfo.textContent = "";
        }
        
        // 显示对话内容
        if (dialogue.expression) {
            dialogueElement.textContent = `${dialogue.text}\n${dialogue.expression}`;
        } else {
            dialogueElement.textContent = dialogue.text;
        }

        if (dialogue.action) {
            dialogueActions.innerHTML = `
                <div class="action-text">${dialogue.action}</div>
                <button class="next-button" onclick="game.nextDialogue()">下一步</button>
            `;
        } else {
            dialogueActions.innerHTML = `
                <button class="next-button" onclick="game.nextDialogue()">下一步</button>
            `;
        }

        // 如果启用自动播放，设置延迟调用下一句
        if (this.autoPlayEnabled) {
            const currentDialogue = dialogue;
            this.autoPlayTimeout = setTimeout(() => {
                // 只在自动播放状态未改变时继续
                if (this.autoPlayEnabled && this.currentDialogueIndex < this.dialogueSequence.length - 1) {
                    this.nextDialogue();
                }
            }, this.autoPlayDelay);
        }
    }
    
    showDialogueAction(action) {
        const dialogueActions = document.getElementById('dialogueActions');
        const choiceContainer = document.getElementById('choiceContainer');
        
        // 隐藏选择区域
        choiceContainer.style.display = 'none';
        
        if (action) {
            dialogueActions.innerHTML = `
                <div class="action-text">${action}</div>
                <button class="next-button" onclick="game.nextDialogue()">下一步</button>
            `;
        } else {
            dialogueActions.innerHTML = `
                <button class="next-button" onclick="game.nextDialogue()">下一步</button>
            `;
        }
    }
    
    showChoice(choiceId) {
        const choiceContainer = document.getElementById('choiceContainer');
        const dialogueActions = document.getElementById('dialogueActions');
        const choiceQuestion = document.getElementById('choiceQuestion');
        const choiceButtons = document.getElementById('choiceButtons');
        
        // 隐藏对话框动作
        dialogueActions.style.display = 'none';
        
        // 显示选择区域
        choiceContainer.style.display = 'block';
        
        // 设置问题
        const choiceData = this.choices[choiceId];
        choiceQuestion.textContent = choiceData.question;
        
        // 生成选择按钮
        choiceButtons.innerHTML = '';
        choiceData.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'choice-button';
            button.textContent = option.text;
            button.onclick = () => this.selectChoice(choiceId, index, option.correct);
            choiceButtons.appendChild(button);
        });
    }

    showNotebookChoice() {
        const choiceContainer = document.getElementById('choiceContainer');
        const dialogueActions = document.getElementById('dialogueActions');
        const choiceQuestion = document.getElementById('choiceQuestion');
        const choiceButtons = document.getElementById('choiceButtons');
        
        // 隐藏对话框动作
        dialogueActions.style.display = 'none';
        
        // 显示选择区域
        choiceContainer.style.display = 'block';
        
        // 设置问题
        choiceQuestion.textContent = `请选择正确的顺序 (${this.currentSequenceIndex + 1}/5)`;
        
        // 生成选择按钮 - 显示可用选项
        choiceButtons.innerHTML = '';
        const availableOptions = this.notebookOptions.filter((option, index) => 
            !this.usedOptions.includes(index)
        );
        
        availableOptions.forEach((option, index) => {
            const originalIndex = this.notebookOptions.findIndex(opt => opt.text === option.text);
            const button = document.createElement('button');
            button.className = 'choice-button';
            button.textContent = `${index + 1}. ${option.text}`;
            button.onclick = () => this.handleNotebookSelection(originalIndex);
            choiceButtons.appendChild(button);
        });
    }

    handleNotebookSelection(selectedIndex) {
        // 如果不在等待选择状态，忽略点击
        if (!this.awaitingNotebookSelection) {
            return;
        }
        
        // 获取选中的选项内容
        const selectedContent = this.notebookOptions[selectedIndex];
        const expectedContent = this.correctSequence[this.currentSequenceIndex];
        
        // 检查选择是否正确（比较选项内容）
        if (selectedContent !== expectedContent) {
            // 选择错误，重新开始游戏（不显示正确答案）
            this.showMessage('错误！世界重启...', 2000);
            
            setTimeout(() => {
                this.restartGame();
            }, 2500);
            return;
        }
        
        // 清除记事本高亮效果
        const notebookContainer = document.getElementById('notebook-container');
        if (notebookContainer) {
            notebookContainer.style.border = '';
            notebookContainer.style.backgroundColor = '';
        }
        
        // 选择正确！
        this.usedOptions.push(selectedIndex);
        this.currentSequenceIndex++; // 移动到下一个顺序位置
        this.awaitingNotebookSelection = false;
        
        // 更新记事本显示
        this.updateNotebookDisplay();
        
        // 检查是否完成了所有5个正确选择
        if (this.currentSequenceIndex >= 5) {
            // 完成所有正确选择，显示True End（不显示成功提示）
            setTimeout(() => {
                this.showTrueEnd();
            }, 1000);
        } else {
            // 继续到下一个对话（不显示成功提示）
            this.nextDialogue();
        }
    }

    showMessage(message, duration = 3000) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message-popup';
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            z-index: 1000;
            font-size: 18px;
            animation: fadeInScale 0.3s ease-out;
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, duration);
    }
    
    selectChoice(choiceId, optionIndex, isCorrect) {
        const buttons = document.querySelectorAll('.choice-button');
        const selectedButton = buttons[optionIndex];
        
        // 禁用所有按钮
        buttons.forEach(btn => btn.disabled = true);
        
        // 动画效果
        if (isCorrect) {
            selectedButton.classList.add('correct');
            this.gameState.correctChoices++;
            
            // 短暂延迟后继续
            setTimeout(() => {
                this.nextDialogue();
            }, 1500);
        } else {
            selectedButton.classList.add('incorrect');
            
            // 短暂延迟后重新开始
            setTimeout(() => {
                this.restartGame();
                this.showMessage('选择错误，重新开始！');
            }, 2000);
        }
    }
    
    nextDialogue() {
        // 如果正在显示打字效果，立即完成打字
        if (this.isTyping) {
            this.skipTyping();
            return;
        }
        
        // 清除自动播放定时器
        if (this.autoPlayTimeout) {
            clearTimeout(this.autoPlayTimeout);
            this.autoPlayTimeout = null;
        }
        
        // 前进到下一个对话
        this.currentDialogueIndex++;
        
        // 检查是否还有对话
        if (this.currentDialogueIndex >= this.dialogueSequence.length) {
            return;
        }
        
        // 显示下一个对话
        this.displayCurrentDialogue();
    }
    
    showTrueEnd() {
        const dialogueContainer = document.querySelector('.dialogue-container');
        const choiceContainer = document.getElementById('choiceContainer');
        const restartSection = document.querySelector('.restart-section');
        
        dialogueContainer.innerHTML = `
            <div class="true-end">
                <h2>True End</h2>
                <p>凉介：谢谢你能读到这里。再见啦！</p>
                <p>悠马：再见！</p>
                <p>春人：就此别过啦！</p>
                <div style="margin-top: 30px; padding: 20px; background: rgba(255, 215, 0, 0.1); border-radius: 10px;">
                    <p style="font-size: 1em; color: #ffd700;">
                        恭喜！你成功完成了所有正确的选择，<br>
                        引导故事到达了真正的结局。<br>
                        <br>
                        这是你的礼物 - 一个完整的故事。
                    </p>
                </div>
            </div>
        `;
        
        // 隐藏选择区域
        choiceContainer.style.display = 'none';
        
        this.gameState.hasEnded = true;
        this.showMessage('游戏完成！你获得了True End！');
    }
    
    restartGame() {
        this.currentStep = 0;
        this.gameState.correctChoices = 0;
        this.gameState.hasEnded = false;
        this.currentSequenceIndex = 0; // 重置选择顺序
        this.usedOptions = []; // 重置已使用选项
        
        // 重置界面
        const dialogueContainer = document.querySelector('.dialogue-container');
        const choiceContainer = document.getElementById('choiceContainer');
        
        dialogueContainer.innerHTML = `
            <div class="character-name" id="characterName">凉介</div>
            <div class="dialogue-text" id="dialogueText">
                啊——哦——呃——
            </div>
            <div class="character-expression" id="characterExpression">
                (>_<)
            </div>
            <div class="dialogue-actions" id="dialogueActions">
                <div class="action-text">听到的话请回答——</div>
                <button class="next-button" onclick="game.nextDialogue()">下一步</button>
            </div>
        `;
        
        choiceContainer.style.display = 'none';
        
        // 重新初始化
        this.init();
    }
    
    showMessage(message) {
        // 创建消息提示
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 20px 30px;
            border-radius: 10px;
            font-size: 1.1em;
            z-index: 1000;
            animation: fadeInScale 0.5s ease;
        `;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        // 3秒后移除
        setTimeout(() => {
            messageDiv.style.animation = 'fadeOut 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(messageDiv);
            }, 500);
        }, 3000);
    }
    
    typeWriter(text, element) {
        this.isTyping = true;
        element.textContent = '';
        element.classList.add('typing-effect');
        
        let i = 0;
        const speed = 50; // 打字速度
        
        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                this.isTyping = false;
                element.classList.remove('typing-effect');
                element.classList.add('dialogue-auto');
                
                // 如果是自动播放模式，等待一段时间后自动进入下一步
                if (this.autoPlay) {
                    setTimeout(() => {
                        if (this.currentStep < this.totalSteps - 1) {
                            this.nextDialogue();
                        }
                    }, 2000);
                }
            }
        };
        
        type();
    }
    
    toggleAutoPlay() {
        this.autoPlay = !this.autoPlay;
        const toggle = document.getElementById('autoPlayToggle');
        
        if (this.autoPlay) {
            toggle.classList.add('active');
            toggle.textContent = '停止自动';
            this.showMessage('自动播放已开启！');
            
            // 开始自动播放序列
            this.startAutoPlaySequence();
        } else {
            toggle.classList.remove('active');
            toggle.textContent = '自动播放';
            this.showMessage('自动播放已关闭！');
        }
    }
    
    startAutoPlaySequence() {
        if (this.autoPlay && this.currentStep < this.totalSteps - 1) {
            setTimeout(() => {
                if (this.autoPlay) {
                    this.nextDialogue();
                }
            }, 3000);
        }
    }
}

// 音乐控制功能
function toggleMusic() {
    if (game) {
        if (game.musicEnabled) {
            // 停止音乐
            game.musicEnabled = false;
            stopEutopiaAudio();
            stopBackgroundMusic();
            document.getElementById('musicToggle').textContent = '🔇';
            game.showMessage('音乐已暂停');
        } else {
            // 开始音乐
            game.musicEnabled = true;
            document.getElementById('musicToggle').textContent = '🎵';
            
            // 尝试播放Eutopia音频文件
            const audioPlayed = playEutopiaAudio();
            if (!audioPlayed) {
                // 如果音频文件无法播放，使用Web Audio API作为后备
                startBackgroundMusic();
                game.showMessage('🎵 开始播放模拟音乐 (备用方案)');
            } else {
                game.showMessage('🎵 开始播放 Eutopia - Yoohsic Roomz');
            }
        }
    }
}

// 播放Eutopia音频文件
function playEutopiaAudio() {
    try {
        const audio = document.getElementById('eutopiaAudio');
        if (!audio) {
            console.log('未找到Eutopia音频文件');
            return false;
        }
        
        // 设置音量
        audio.volume = 0.3;
        audio.loop = true;
        
        // 尝试播放音频
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log('Eutopia音乐播放成功');
                game.showMessage('🎵 Eutopia播放中...');
                game.eutopiaAudio = audio;
            }).catch((error) => {
                console.log('Eutopia音频播放失败:', error);
                // 如果播放失败，返回false以便使用后备方案
                return false;
            });
        }
        
        return true;
    } catch (error) {
        console.log('播放Eutopia音频时出错:', error);
        return false;
    }
}

// 停止Eutopia音频
function stopEutopiaAudio() {
    try {
        const audio = document.getElementById('eutopiaAudio');
        if (audio && !audio.paused) {
            audio.pause();
            audio.currentTime = 0; // 重置播放位置
        }
        game.eutopiaAudio = null;
    } catch (error) {
        console.log('停止Eutopia音频时出错:', error);
    }
}

// 开始背景音乐（使用Web Audio API）
function startBackgroundMusic() {
    if (!game || !game.musicEnabled) return;
    
    try {
        if (!game.audioContext) {
            game.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        // 创建多个振荡器来生成和声背景音乐
        const audioContext = game.audioContext;
        const masterGain = audioContext.createGain();
        masterGain.connect(audioContext.destination);
        masterGain.gain.setValueAtTime(0.1, audioContext.currentTime); // 低音量
        
        // 创建主要的和声频率（C大调和弦）
        const frequencies = [261.63, 329.63, 392.00]; // C, E, G
        
        frequencies.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            
            oscillator.connect(gain);
            gain.connect(masterGain);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            
            // 添加轻微的调制
            const lfo = audioContext.createOscillator();
            const lfoGain = audioContext.createGain();
            lfo.frequency.setValueAtTime(0.5 + index * 0.2, audioContext.currentTime);
            lfoGain.gain.setValueAtTime(2, audioContext.currentTime);
            
            lfo.connect(lfoGain);
            lfoGain.connect(oscillator.frequency);
            
            // 缓慢淡入
            gain.gain.setValueAtTime(0, audioContext.currentTime);
            gain.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 2);
            
            oscillator.start();
            lfo.start();
            
            game.musicOscillators.push(oscillator, lfo, gain);
        });
        
        // 每隔几秒添加一个旋律音符
        startMelodyLoop();
        
    } catch (error) {
        console.log('音频播放失败:', error);
        game.showMessage('浏览器不支持音频功能');
    }
}

// 停止背景音乐
function stopBackgroundMusic() {
    if (!game) return;
    
    try {
        if (game.musicOscillators.length > 0) {
            const audioContext = game.audioContext;
            const endTime = audioContext.currentTime + 1; // 1秒淡出
            
            game.musicOscillators.forEach(osc => {
                if (osc.gain) {
                    osc.gain.gain.linearRampToValueAtTime(0, endTime);
                }
                setTimeout(() => {
                    if (osc.stop) {
                        osc.stop();
                    }
                }, 1000);
            });
            
            game.musicOscillators = [];
        }
    } catch (error) {
        console.log('停止音乐时出错:', error);
    }
}

// 旋律循环
function startMelodyLoop() {
    if (!game || !game.musicEnabled) return;
    
    // 简单的旋律模式
    const melodyNotes = [523.25, 659.25, 783.99, 659.25, 523.25, 659.25, 783.99, 880.00]; // C5, E5, G5, E5, C5, E5, G5, A5
    let noteIndex = 0;
    
    const playNote = () => {
        if (!game || !game.musicEnabled) return;
        
        try {
            const audioContext = game.audioContext;
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(melodyNotes[noteIndex], audioContext.currentTime);
            
            // 音符持续时间
            gain.gain.setValueAtTime(0, audioContext.currentTime);
            gain.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.1);
            gain.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.8);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 1);
            
            noteIndex = (noteIndex + 1) % melodyNotes.length;
            
            // 每秒播放一个音符
            setTimeout(playNote, 1000);
            
        } catch (error) {
            console.log('播放旋律音符时出错:', error);
        }
    };
    
    // 开始播放旋律
    setTimeout(playNote, 1000);
}

// 记事本功能
function toggleNotebook() {
    const notebook = document.getElementById('notebook-content');
    notebook.classList.toggle('hidden');
}

// 自动播放切换功能
function toggleAutoPlay() {
    if (game) {
        game.toggleAutoPlay();
    }
}

// 初始化游戏
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new Galgame();
    
    // 添加淡出动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});