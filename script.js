// Quran Jar Data: 6 categories, 5 verified Ayat each
const quranJarData = {
  happiness: {
    label: "Happiness",
    ayat: [
      {
        arabic: "قُلْ بِفَضْلِ اللَّهِ وَبِرَحْمَتِهِ فَبِذَٰلِكَ فَلْيَفْرَحُوا هُوَ خَيْرٌ مِّمَّا يَجْمَعُونَ",
        urdu: "کہہ دو کہ (یہ) اللہ کے فضل اور اس کی رحمت سے ہے، پس چاہیے کہ وہ اسی پر خوش ہوں، یہ اس سے بہتر ہے جو وہ جمع کرتے ہیں۔",
        ref: "سورۃ یونس: 58"
      },
      {
        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        urdu: "اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی، اور ہمیں آگ کے عذاب سے بچا۔",
        ref: "سورۃ البقرۃ: 201"
      },
      {
        arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
        urdu: "اور عنقریب آپ کا رب آپ کو اتنا عطا فرمائے گا کہ آپ راضی ہو جائیں گے۔",
        ref: "سورۃ الضحیٰ: 5"
      },
      {
        arabic: "فَرِحِينَ بِمَا آتَاهُمُ اللَّهُ مِن فَضْلِهِ",
        urdu: "وہ اس پر خوش ہیں جو اللہ نے انہیں اپنے فضل سے عطا فرمایا۔",
        ref: "سورۃ آل عمران: 170"
      },
      {
        arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
        urdu: "اے ہمارے رب! ہمیں ہماری بیویوں اور اولاد کی طرف سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا پیشوا بنا۔",
        ref: "سورۃ الفرقان: 74"
      }
    ]
  },
  sadness: {
    label: "Sadness",
    ayat: [
      {
        arabic: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
        urdu: "غم نہ کر، بے شک اللہ ہمارے ساتھ ہے۔",
        ref: "سورۃ التوبۃ: 40"
      },
      {
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        urdu: "پس بے شک مشکل کے ساتھ آسانی ہے، یقیناً مشکل کے ساتھ آسانی ہے۔",
        ref: "سورۃ الشرح: 5–6"
      },
      {
        arabic: "قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ",
        urdu: "انہوں نے کہا: میں تو اپنی پریشانی اور غم کی فریاد صرف اللہ ہی سے کرتا ہوں۔",
        ref: "سورۃ یوسف: 86"
      },
      {
        arabic: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ",
        urdu: "اور کمزور نہ پڑو اور غم نہ کرو، اور تم ہی غالب رہو گے اگر تم مومن ہو۔",
        ref: "سورۃ آل عمران: 139"
      },
      {
        arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        urdu: "اللہ کسی جان پر اس کی طاقت سے بڑھ کر بوجھ نہیں ڈالتا۔",
        ref: "سورۃ البقرۃ: 286"
      }
    ]
  },
  gratitude: {
    label: "Gratitude",
    ayat: [
      {
        arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        urdu: "اگر تم شکر کرو گے تو میں تمہیں ضرور اور زیادہ دوں گا۔",
        ref: "سورۃ ابراہیم: 7"
      },
      {
        arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
        urdu: "پس تم مجھے یاد رکھو، میں تمہیں یاد رکھوں گا، اور میرا شکر ادا کرو اور ناشکری نہ کرو۔",
        ref: "سورۃ البقرۃ: 152"
      },
      {
        arabic: "هَٰذَا مِن فَضْلِ رَبِّي لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ",
        urdu: "یہ میرے رب کے فضل سے ہے تاکہ وہ مجھے آزمائے کہ میں شکر کرتا ہوں یا ناشکری۔",
        ref: "سورۃ النمل: 40"
      },
      {
        arabic: "وَمَا بِكُم مِّن نِّعْمَةٍ فَمِنَ اللَّهِ",
        urdu: "اور تمہارے پاس جو بھی نعمت ہے، وہ سب اللہ ہی کی طرف سے ہے۔",
        ref: "سورۃ النحل: 53"
      },
      {
        arabic: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ",
        urdu: "اور اپنے رب کی نعمت کا ذکر کرتے رہو۔",
        ref: "سورۃ الضحیٰ: 11"
      }
    ]
  },
  tawbah: {
    label: "Tawbah",
    ayat: [
      {
        arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا",
        urdu: "کہہ دیجیے: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی! اللہ کی رحمت سے مایوس نہ ہو، بے شک اللہ سارے گناہ معاف فرما دیتا ہے۔",
        ref: "سورۃ الزمر: 53"
      },
      {
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَّصُوحًا",
        urdu: "اے ایمان والو! اللہ کے حضور سچی پکی توبہ کرو۔",
        ref: "سورۃ التحریم: 8"
      },
      {
        arabic: "إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ",
        urdu: "بے شک اللہ توبہ کرنے والوں سے محبت کرتا ہے اور پاکیزگی اختیار کرنے والوں سے محبت کرتا ہے۔",
        ref: "سورۃ البقرۃ: 222"
      },
      {
        arabic: "وَمَن يَعْمَلْ سُوءًا أَوْ يَظْلِمْ نَفْسَهُ ثُمَّ يَسْتَغْفِرِ اللَّهَ يَجِدِ اللَّهَ غَفُورًا رَّحِيمًا",
        urdu: "اور جو کوئی برائی کر بیٹھے یا اپنی جان پر ظلم کرے، پھر اللہ سے بخشش مانگے تو وہ اللہ کو بخشنے والا، نہایت مہربان پائے گا۔",
        ref: "سورۃ النساء: 110"
      },
      {
        arabic: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
        urdu: "اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اور اگر تو نے ہمیں نہ بخشا اور ہم پر رحم نہ فرمایا تو ہم ضرور نقصان اٹھانے والوں میں سے ہو جائیں گے۔",
        ref: "سورۃ الأعراف: 23"
      }
    ]
  },
  light: {
    label: "Light and Guidance",
    ayat: [
      {
        arabic: "اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ",
        urdu: "اللہ آسمانوں اور زمین کا نور ہے۔",
        ref: "سورۃ النور: 35"
      },
      {
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",
        urdu: "ہمیں سیدھے راستے کی ہدایت عطا فرما، ان لوگوں کے راستے کی جن پر تو نے انعام فرمایا۔",
        ref: "سورۃ الفاتحۃ: 6–7"
      },
      {
        arabic: "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُم مِّنَ الظُّلُمَاتِ إِلَى النُّورِ",
        urdu: "اللہ ایمان والوں کا کارساز ہے، وہ انہیں اندھیروں سے نکال کر روشنی (نور) کی طرف لے آتا ہے۔",
        ref: "سورۃ البقرۃ: 257"
      },
      {
        arabic: "أَوَمَن كَانَ مَيْتًا فَأَحْيَيْنَاهُ وَجَعَلْنَا لَهُ نُورًا يَمْشِي بِهِ فِي النَّاسِ",
        urdu: "بھلا جو شخص مردہ (بے علم و بے ہدایت) تھا پھر ہم نے اسے زندہ کیا اور اس کے لیے ایک نور بنا دیا جس کی روشنی میں وہ لوگوں کے درمیان چلتا ہے۔",
        ref: "سورۃ الأنعام: 122"
      },
      {
        arabic: "يَهْدِي بِهِ اللَّهُ مَنِ اتَّبَعَ رِضْوَانَهُ سُبُلَ السَّلَامِ وَيُخْرِجُهُم مِّنَ الظُّلُمَاتِ إِلَى النُّورِ بِإِذْنِهِ",
        urdu: "اس کے ذریعے اللہ ان لوگوں کو جو اس کی رضا کے طالب ہوں سلامتی کے راستوں کی ہدایت دیتا ہے اور اپنے حکم سے انہیں اندھیروں سے نکال کر نور کی طرف لے آتا ہے۔",
        ref: "سورۃ المائدۃ: 16"
      }
    ]
  },
  anxious: {
    label: "Anxious",
    ayat: [
      {
        arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        urdu: "خبردار! اللہ ہی کے ذکر سے دلوں کو اطمینان نصیب ہوتا ہے۔",
        ref: "سورۃ الرعد: 28"
      },
      {
        arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
        urdu: "اور جو اللہ پر بھروسہ کرے تو وہ اسے کافی ہے۔",
        ref: "سورۃ الطلاق: 3"
      },
      {
        arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        urdu: "ہمیں اللہ کافی ہے اور وہ بہترین کارساز ہے۔",
        ref: "سورۃ آل عمران: 173"
      },
      {
        arabic: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
        urdu: "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصورواروں میں سے ہوں۔",
        ref: "سورۃ الأنبياء: 87"
      },
      {
        arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        urdu: "اے ایمان والو! صبر اور نماز کے ذریعے مدد مانگو، بے شک اللہ صبر کرنے والوں کے ساتھ ہے۔",
        ref: "سورۃ البقرۃ: 153"
      }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Quran Jar Logic
  const jarButtons = document.querySelectorAll(".jar-btn");
  const jarOutput = document.getElementById("jar-output");
  const nextAyahBtn = document.getElementById("next-ayah-btn");
  const showAllBtn = document.getElementById("show-all-btn");

  if (jarButtons.length > 0 && jarOutput) {
    let currentCategory = "happiness";
    let currentIndex = 0;
    let showAllMode = false;

    function renderAyah() {
      const cat = quranJarData[currentCategory];
      if (!cat) return;

      if (showAllMode) {
        jarOutput.innerHTML = cat.ayat
          .map(
            (item, idx) => `
            <div class="card">
              <div class="card-top">
                <span class="item-number">${cat.label} — Ayah ${idx + 1}</span>
              </div>
              <p class="arabic-text">${item.arabic}</p>
              <p class="urdu-text">${item.urdu}</p>
              <p class="reference-text">${item.ref}</p>
            </div>
          `
          )
          .join("");
      } else {
        const item = cat.ayat[currentIndex];
        jarOutput.innerHTML = `
          <div class="card">
            <div class="card-top">
              <span class="item-number">${cat.label} (${currentIndex + 1} / ${cat.ayat.length})</span>
            </div>
            <p class="arabic-text">${item.arabic}</p>
            <p class="urdu-text">${item.urdu}</p>
            <p class="reference-text">${item.ref}</p>
          </div>
        `;
      }
    }

    jarButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        jarButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        currentIndex = 0;
        renderAyah();
      });
    });

    if (nextAyahBtn) {
      nextAyahBtn.addEventListener("click", () => {
        showAllMode = false;
        if (showAllBtn) showAllBtn.textContent = "Show All 5 Ayat";
        const cat = quranJarData[currentCategory];
        currentIndex = (currentIndex + 1) % cat.ayat.length;
        renderAyah();
      });
    }

    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        showAllMode = !showAllMode;
        showAllBtn.textContent = showAllMode ? "Show Single Ayah" : "Show All 5 Ayat";
        renderAyah();
      });
    }

    renderAyah();
  }

  // 2. Tasbeeh Counter Logic
  const tasbeehCards = document.querySelectorAll(".tasbeeh-card");
  if (tasbeehCards.length > 0) {
    tasbeehCards.forEach((card) => {
      const id = card.dataset.id;
      const target = parseInt(card.dataset.target, 10);
      const countEl = card.querySelector(".tasbeeh-count");
      const tapBtn = card.querySelector(".tasbeeh-tap");
      const resetBtn = card.querySelector(".tasbeeh-reset");

      let count = parseInt(localStorage.getItem(`tasbeeh_${id}`) || "0", 10);

      function updateDisplay() {
        countEl.textContent = count;
        if (count >= target) {
          countEl.style.color = "#5c8055";
        } else {
          countEl.style.color = "";
        }
      }

      tapBtn.addEventListener("click", () => {
        if (count < target) {
          count += 1;
        } else {
          count = 0;
        }
        localStorage.setItem(`tasbeeh_${id}`, String(count));
        updateDisplay();
      });

      resetBtn.addEventListener("click", () => {
        count = 0;
        localStorage.setItem(`tasbeeh_${id}`, "0");
        updateDisplay();
      });

      updateDisplay();
    });
  }

  // 3. Journaling Notepad Logic
  const journalArea = document.getElementById("journal-textarea");
  const saveStatus = document.getElementById("save-status");
  const clearJournalBtn = document.getElementById("clear-journal-btn");

  if (journalArea) {
    const savedNote = localStorage.getItem("midad_al_noor_journal");
    if (savedNote) {
      journalArea.value = savedNote;
    }

    journalArea.addEventListener("input", () => {
      localStorage.setItem("midad_al_noor_journal", journalArea.value);
      if (saveStatus) {
        saveStatus.textContent = "Saved automatically";
      }
    });

    if (clearJournalBtn) {
      clearJournalBtn.addEventListener("click", () => {
        if (confirm("Clear your current journal entry?")) {
          journalArea.value = "";
          localStorage.removeItem("midad_al_noor_journal");
          if (saveStatus) {
            saveStatus.textContent = "Cleared";
          }
        }
      });
    }
  }
});
