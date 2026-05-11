// ==UserScript==
// @name         AI Assistant (All Sites - Short Answer + OCR + Reset)
// @namespace    http://tampermonkey.net/
// @version      6.0
// @description  AI Assistant for any site, short direct answers, image OCR, resets on toggle
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @require      https://cdn.jsdelivr.net/npm/tesseract.js@2.1.1/dist/tesseract.min.js
// ==/UserScript==

let apiKey = GM_getValue("openai_api_key", null);
if (!apiKey) {
  apiKey = prompt("Enter your OpenAI API key:");
  GM_setValue("openai_api_key", apiKey);
}

(function () {
    'use strict';

    const MODEL = 'gpt-4o';

    const container = document.createElement('div');
    container.id = 'ai-box';
    Object.assign(container.style, {
        position: 'fixed',
        bottom: '10px',
        right: '10px',
        width: '280px',
        background: 'transparent',
        fontFamily: 'monospace',
        fontSize: '12px',
        zIndex: '999999',
        color: '#ccc',
        display: 'none',
        border: 'none'
    });

    container.innerHTML = `
        <textarea id="ai-input" placeholder="..." style="width: 100%; height: 60px; background: transparent; color: #ccc; border: none; resize: none;"></textarea>
        <pre id="ai-response" style="margin-top: 4px; white-space: pre-wrap; font-size: 11px; background: none; border: none; color: #ccc;"></pre>
    `;
    document.body.appendChild(container);

    const $ = (id) => document.getElementById(id);
    let dots = '', interval;

    async function queryAI(prompt) {
        dots = '';
        clearInterval(interval);
        interval = setInterval(() => {
            dots = dots.length < 3 ? dots + '.' : '';
            $('ai-response').innerText = dots;
        }, 400);

        try {
            const res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + apiKey,
                },
                body: JSON.stringify({
                    model: MODEL,
                    messages: [
                        { role: 'system', content: 'You are a strict quiz assistant. Only reply with the correct answer and nothing else. Do not explain or add context.' },
                        { role: 'user', content: prompt }
                    ],
                    temperature: 0.3,
                })
            });
            const data = await res.json();
            clearInterval(interval);
            $('ai-response').innerText = data.choices?.[0]?.message?.content || '[no response]';
        } catch (err) {
            clearInterval(interval);
            $('ai-response').innerText = '⚠️ Error: ' + err.message;
        }
    }

    $('ai-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            const value = $('ai-input').value.trim();
            if (value) queryAI(value);
        }
    });

    $('ai-input').addEventListener('paste', (event) => {
        const items = (event.clipboardData || event.originalEvent.clipboardData).items;
        for (const item of items) {
            if (item.type.indexOf('image') === 0) {
                const blob = item.getAsFile();
                $('ai-response').innerText = '[Reading image...]';
                Tesseract.recognize(blob, 'eng')
                    .then(({ data: { text } }) => {
                        $('ai-input').value = text.trim();
                        $('ai-response').innerText = '[OCR complete. Press Enter.]';
                    })
                    .catch(err => {
                        $('ai-response').innerText = '❌ OCR failed: ' + err.message;
                    });
                break;
            }
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.shiftKey && e.key === 'X') {
            e.preventDefault();
            const visible = container.style.display === 'block';
            container.style.display = visible ? 'none' : 'block';
            if (!visible) {
                $('ai-input').value = '';
                $('ai-response').innerText = '';
                $('ai-input').focus();
            }
        }
    });
})();
