'use strict';
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "en": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Read battery levels from Linux USB receivers",
      "s.devBatteries.linuxReceiversHint": "Off by default. Sends status requests to the 2.4 GHz receivers for VXE R1, AULA F75 and GameSir Cyclone 2 (XInput). Requires read and write access to hidraw.",
      "s.devBatteries.usbHelp": "Missing batteries? Check USB permissions",
      "s.devBatteries.usbRules": "This switch cannot grant access. On systems using systemd-logind, have an administrator open the file below and add the first rule plus the lines for your receivers.",
      "s.devBatteries.usbReload": "Reload the rules, then unplug and reconnect the receivers."
    }
  },
  "tr": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Linux’ta USB alıcılarından pil düzeylerini oku",
      "s.devBatteries.linuxReceiversHint": "Varsayılan olarak kapalıdır. VXE R1, AULA F75 ve GameSir Cyclone 2 (XInput) 2,4 GHz alıcılarına durum sorgusu gönderir. hidraw için okuma ve yazma izni gerekir.",
      "s.devBatteries.usbHelp": "Piller görünmüyor mu? USB izinlerini kontrol edin",
      "s.devBatteries.usbRules": "Bu anahtar erişim izni vermez. systemd-logind kullanan sistemlerde yöneticiden aşağıdaki dosyayı açıp ilk kuralı ve alıcılarınıza ait satırları eklemesini isteyin.",
      "s.devBatteries.usbReload": "Kuralları yeniden yükleyip alıcıları çıkarın ve tekrar takın."
    }
  },
  "de": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Akkustände unter Linux über USB-Empfänger auslesen",
      "s.devBatteries.linuxReceiversHint": "Standardmäßig aus. Sendet Statusabfragen an die 2,4-GHz-Empfänger von VXE R1, AULA F75 und GameSir Cyclone 2 (XInput). Erfordert Lese- und Schreibzugriff auf hidraw.",
      "s.devBatteries.usbHelp": "Akkus fehlen? USB-Berechtigungen prüfen",
      "s.devBatteries.usbRules": "Dieser Schalter erteilt keinen Zugriff. Auf Systemen mit systemd-logind die folgende Datei als Administrator öffnen und die erste Regel sowie die Zeilen für die eigenen Empfänger hinzufügen.",
      "s.devBatteries.usbReload": "Regeln neu laden, dann Empfänger abziehen und wieder einstecken."
    }
  },
  "fr": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Lire les niveaux de batterie via les récepteurs USB sous Linux",
      "s.devBatteries.linuxReceiversHint": "Désactivé par défaut. Interroge les récepteurs 2,4 GHz des VXE R1, AULA F75 et GameSir Cyclone 2 (XInput). Nécessite un accès en lecture et en écriture à hidraw.",
      "s.devBatteries.usbHelp": "Batteries absentes ? Vérifiez les autorisations USB",
      "s.devBatteries.usbRules": "Ce bouton ne donne pas accès aux périphériques. Avec systemd-logind, demandez à un administrateur d’ouvrir le fichier suivant et d’ajouter la première règle et les lignes de vos récepteurs.",
      "s.devBatteries.usbReload": "Rechargez les règles, puis débranchez et rebranchez les récepteurs."
    }
  },
  "es": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Leer niveles de batería mediante receptores USB en Linux",
      "s.devBatteries.linuxReceiversHint": "Desactivado por defecto. Consulta el estado de los receptores de 2,4 GHz de VXE R1, AULA F75 y GameSir Cyclone 2 (XInput). Requiere acceso de lectura y escritura a hidraw.",
      "s.devBatteries.usbHelp": "¿Faltan baterías? Comprueba los permisos USB",
      "s.devBatteries.usbRules": "Este interruptor no concede acceso. En sistemas con systemd-logind, pide al administrador que abra el archivo siguiente y añada la primera regla y las líneas de tus receptores.",
      "s.devBatteries.usbReload": "Recarga las reglas y desconecta y vuelve a conectar los receptores."
    }
  },
  "it": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Leggi i livelli della batteria dai ricevitori USB su Linux",
      "s.devBatteries.linuxReceiversHint": "Disattivato per impostazione predefinita. Invia richieste di stato ai ricevitori a 2,4 GHz di VXE R1, AULA F75 e GameSir Cyclone 2 (XInput). Richiede accesso in lettura e scrittura a hidraw.",
      "s.devBatteries.usbHelp": "Batterie mancanti? Verifica i permessi USB",
      "s.devBatteries.usbRules": "Questo interruttore non concede l’accesso. Con systemd-logind, chiedi a un amministratore di aprire il file seguente e aggiungere la prima regola e le righe dei tuoi ricevitori.",
      "s.devBatteries.usbReload": "Ricarica le regole, poi scollega e ricollega i ricevitori."
    }
  },
  "pt": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Ler níveis de bateria através dos recetores USB no Linux",
      "s.devBatteries.linuxReceiversHint": "Desativado por predefinição. Consulta o estado dos recetores de 2,4 GHz do VXE R1, AULA F75 e GameSir Cyclone 2 (XInput). Requer acesso de leitura e escrita a hidraw.",
      "s.devBatteries.usbHelp": "Faltam baterias? Verifique as permissões USB",
      "s.devBatteries.usbRules": "Esta opção não concede acesso. Em sistemas com systemd-logind, peça ao administrador para abrir o ficheiro abaixo e adicionar a primeira regra e as linhas dos seus recetores.",
      "s.devBatteries.usbReload": "Recarregue as regras, desligue e volte a ligar os recetores."
    }
  },
  "pt-BR": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Ler níveis de bateria pelos receptores USB no Linux",
      "s.devBatteries.linuxReceiversHint": "Desativado por padrão. Consulta o estado dos receptores de 2,4 GHz do VXE R1, AULA F75 e GameSir Cyclone 2 (XInput). Requer acesso de leitura e gravação a hidraw.",
      "s.devBatteries.usbHelp": "As baterias não aparecem? Verifique as permissões USB",
      "s.devBatteries.usbRules": "Esta opção não concede acesso. Em sistemas com systemd-logind, peça ao administrador para abrir o arquivo abaixo e adicionar a primeira regra e as linhas dos seus receptores.",
      "s.devBatteries.usbReload": "Recarregue as regras, desconecte e reconecte os receptores."
    }
  },
  "nl": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Batterijniveaus via USB-ontvangers uitlezen in Linux",
      "s.devBatteries.linuxReceiversHint": "Standaard uit. Vraagt de status op bij de 2,4GHz-ontvangers van VXE R1, AULA F75 en GameSir Cyclone 2 (XInput). Lees- en schrijftoegang tot hidraw is vereist.",
      "s.devBatteries.usbHelp": "Ontbreken batterijen? Controleer de USB-rechten",
      "s.devBatteries.usbRules": "Deze schakelaar verleent geen toegang. Laat op systemen met systemd-logind een beheerder het onderstaande bestand openen en de eerste regel en de regels voor uw ontvangers toevoegen.",
      "s.devBatteries.usbReload": "Laad de regels opnieuw, koppel de ontvangers los en sluit ze weer aan."
    }
  },
  "pl": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Odczyt poziomu baterii przez odbiorniki USB w systemie Linux",
      "s.devBatteries.linuxReceiversHint": "Domyślnie wyłączone. Wysyła zapytania o stan do odbiorników 2,4 GHz urządzeń VXE R1, AULA F75 i GameSir Cyclone 2 (XInput). Wymaga uprawnień do odczytu i zapisu w hidraw.",
      "s.devBatteries.usbHelp": "Brak baterii? Sprawdź uprawnienia USB",
      "s.devBatteries.usbRules": "Ten przełącznik nie przyznaje dostępu. W systemach z systemd-logind poproś administratora o otwarcie pliku poniżej i dodanie pierwszej reguły oraz wierszy dla odbiorników.",
      "s.devBatteries.usbReload": "Wczytaj reguły ponownie, a następnie odłącz i podłącz odbiorniki."
    }
  },
  "ru": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Читать уровень заряда через USB-приёмники в Linux",
      "s.devBatteries.linuxReceiversHint": "По умолчанию отключено. Запрашивает состояние приёмников 2,4 ГГц VXE R1, AULA F75 и GameSir Cyclone 2 (XInput). Нужны права на чтение и запись hidraw.",
      "s.devBatteries.usbHelp": "Батареи не видны? Проверьте права доступа к USB",
      "s.devBatteries.usbRules": "Этот переключатель не даёт прав доступа. В системах с systemd-logind попросите администратора открыть указанный файл и добавить первое правило и строки для ваших приёмников.",
      "s.devBatteries.usbReload": "Перезагрузите правила, затем отсоедините и снова подключите приёмники."
    }
  },
  "el": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Ανάγνωση στάθμης μπαταρίας μέσω δεκτών USB στο Linux",
      "s.devBatteries.linuxReceiversHint": "Απενεργοποιημένο από προεπιλογή. Στέλνει αιτήματα κατάστασης στους δέκτες 2,4 GHz των VXE R1, AULA F75 και GameSir Cyclone 2 (XInput). Απαιτεί πρόσβαση ανάγνωσης και εγγραφής στο hidraw.",
      "s.devBatteries.usbHelp": "Δεν εμφανίζονται μπαταρίες; Ελέγξτε τα δικαιώματα USB",
      "s.devBatteries.usbRules": "Ο διακόπτης δεν παραχωρεί πρόσβαση. Σε συστήματα με systemd-logind ζητήστε από τον διαχειριστή να ανοίξει το παρακάτω αρχείο και να προσθέσει τον πρώτο κανόνα και τις γραμμές των δεκτών σας.",
      "s.devBatteries.usbReload": "Φορτώστε ξανά τους κανόνες, αποσυνδέστε και συνδέστε ξανά τους δέκτες."
    }
  },
  "vi": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Đọc mức pin qua bộ thu USB trên Linux",
      "s.devBatteries.linuxReceiversHint": "Mặc định tắt. Gửi yêu cầu trạng thái đến bộ thu 2,4 GHz của VXE R1, AULA F75 và GameSir Cyclone 2 (XInput). Cần quyền đọc và ghi hidraw.",
      "s.devBatteries.usbHelp": "Không thấy pin? Kiểm tra quyền USB",
      "s.devBatteries.usbRules": "Công tắc này không cấp quyền truy cập. Trên hệ thống dùng systemd-logind, hãy nhờ quản trị viên mở tệp bên dưới và thêm quy tắc đầu tiên cùng các dòng dành cho bộ thu của bạn.",
      "s.devBatteries.usbReload": "Nạp lại quy tắc rồi rút và cắm lại bộ thu."
    }
  },
  "zh": {
    "strings": {
      "s.devBatteries.linuxReceivers": "在 Linux 上通过 USB 接收器读取电量",
      "s.devBatteries.linuxReceiversHint": "默认关闭。向 VXE R1、AULA F75 和 GameSir Cyclone 2 (XInput) 的 2.4 GHz 接收器发送状态请求。需要 hidraw 读写权限。",
      "s.devBatteries.usbHelp": "看不到电池？请检查 USB 权限",
      "s.devBatteries.usbRules": "此开关无法授予访问权限。在使用 systemd-logind 的系统上，请管理员打开以下文件，添加第一条规则及接收器对应的行。",
      "s.devBatteries.usbReload": "重新加载规则，然后拔下并重新插入接收器。"
    }
  },
  "ja": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Linux で USB レシーバーから電池残量を取得",
      "s.devBatteries.linuxReceiversHint": "初期設定はオフです。VXE R1、AULA F75、GameSir Cyclone 2 (XInput) の 2.4 GHz レシーバーに状態を問い合わせます。hidraw の読み書き権限が必要です。",
      "s.devBatteries.usbHelp": "電池残量が表示されない場合は USB 権限を確認",
      "s.devBatteries.usbRules": "このスイッチでは権限を付与できません。systemd-logind を使用する場合は、管理者に以下のファイルを開いて最初のルールと該当するレシーバーの行を追加してもらってください。",
      "s.devBatteries.usbReload": "ルールを再読み込みし、レシーバーを抜き差ししてください。"
    }
  },
  "ko": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Linux에서 USB 수신기로 배터리 잔량 읽기",
      "s.devBatteries.linuxReceiversHint": "기본값은 꺼짐입니다. VXE R1, AULA F75 및 GameSir Cyclone 2(XInput)의 2.4 GHz 수신기에 상태를 요청합니다. hidraw 읽기 및 쓰기 권한이 필요합니다.",
      "s.devBatteries.usbHelp": "배터리가 보이지 않나요? USB 권한 확인",
      "s.devBatteries.usbRules": "이 스위치는 접근 권한을 부여하지 않습니다. systemd-logind를 사용하는 경우 관리자에게 아래 파일을 열고 첫 번째 규칙과 해당 수신기 줄을 추가해 달라고 요청하세요.",
      "s.devBatteries.usbReload": "규칙을 다시 불러온 후 수신기를 뺐다가 다시 연결하세요."
    }
  },
  "id": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Baca tingkat baterai melalui penerima USB di Linux",
      "s.devBatteries.linuxReceiversHint": "Secara default nonaktif. Mengirim permintaan status ke penerima 2,4 GHz VXE R1, AULA F75, dan GameSir Cyclone 2 (XInput). Memerlukan akses baca dan tulis ke hidraw.",
      "s.devBatteries.usbHelp": "Baterai tidak muncul? Periksa izin USB",
      "s.devBatteries.usbRules": "Sakelar ini tidak memberikan akses. Pada sistem dengan systemd-logind, minta administrator membuka berkas berikut dan menambahkan aturan pertama serta baris untuk penerima Anda.",
      "s.devBatteries.usbReload": "Muat ulang aturan, lalu cabut dan pasang kembali penerima."
    }
  },
  "th": {
    "strings": {
      "s.devBatteries.linuxReceivers": "อ่านระดับแบตเตอรี่ผ่านตัวรับ USB บน Linux",
      "s.devBatteries.linuxReceiversHint": "ปิดไว้โดยค่าเริ่มต้น ส่งคำขอสถานะไปยังตัวรับ 2.4 GHz ของ VXE R1, AULA F75 และ GameSir Cyclone 2 (XInput) ต้องมีสิทธิ์อ่านและเขียน hidraw",
      "s.devBatteries.usbHelp": "ไม่เห็นแบตเตอรี่ใช่ไหม ตรวจสอบสิทธิ์ USB",
      "s.devBatteries.usbRules": "สวิตช์นี้ไม่ให้สิทธิ์เข้าถึง หากใช้ systemd-logind ให้ผู้ดูแลระบบเปิดไฟล์ด้านล่างแล้วเพิ่มกฎแรกและบรรทัดสำหรับตัวรับของคุณ",
      "s.devBatteries.usbReload": "โหลดกฎใหม่ แล้วถอดตัวรับและเสียบกลับเข้าไป"
    }
  },
  "uk": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Зчитувати рівень заряду через USB-приймачі в Linux",
      "s.devBatteries.linuxReceiversHint": "Типово вимкнено. Запитує стан приймачів 2,4 ГГц для VXE R1, AULA F75 та GameSir Cyclone 2 (XInput). Потрібні права на читання й запис hidraw.",
      "s.devBatteries.usbHelp": "Батареї не відображаються? Перевірте права USB",
      "s.devBatteries.usbRules": "Цей перемикач не надає доступу. У системах із systemd-logind попросіть адміністратора відкрити вказаний файл і додати перше правило та рядки для ваших приймачів.",
      "s.devBatteries.usbReload": "Перезавантажте правила, від’єднайте та знову під’єднайте приймачі."
    }
  },
  "hi": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Linux में USB रिसीवर से बैटरी स्तर पढ़ें",
      "s.devBatteries.linuxReceiversHint": "डिफ़ॉल्ट रूप से बंद है। VXE R1, AULA F75 और GameSir Cyclone 2 (XInput) के 2.4 GHz रिसीवर को स्थिति के अनुरोध भेजता है। hidraw को पढ़ने और लिखने की अनुमति चाहिए।",
      "s.devBatteries.usbHelp": "बैटरियाँ नहीं दिख रहीं? USB अनुमतियाँ जाँचें",
      "s.devBatteries.usbRules": "यह स्विच अनुमति नहीं देता। systemd-logind वाले सिस्टम पर व्यवस्थापक से नीचे दी गई फ़ाइल खोलकर पहला नियम और अपने रिसीवर की पंक्तियाँ जोड़ने को कहें।",
      "s.devBatteries.usbReload": "नियम फिर से लोड करें और रिसीवर निकालकर दोबारा लगाएँ।"
    }
  },
  "cs": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Číst stav baterie přes USB přijímače v Linuxu",
      "s.devBatteries.linuxReceiversHint": "Ve výchozím nastavení vypnuto. Odesílá dotazy na stav přijímačům 2,4 GHz zařízení VXE R1, AULA F75 a GameSir Cyclone 2 (XInput). Vyžaduje oprávnění ke čtení a zápisu do hidraw.",
      "s.devBatteries.usbHelp": "Chybí baterie? Zkontrolujte oprávnění USB",
      "s.devBatteries.usbRules": "Tento přepínač neuděluje přístup. V systémech se systemd-logind požádejte správce, aby otevřel níže uvedený soubor a přidal první pravidlo a řádky pro vaše přijímače.",
      "s.devBatteries.usbReload": "Znovu načtěte pravidla, odpojte přijímače a znovu je připojte."
    }
  },
  "ro": {
    "strings": {
      "s.devBatteries.linuxReceivers": "Citește nivelul bateriei prin receptoare USB în Linux",
      "s.devBatteries.linuxReceiversHint": "Dezactivat implicit. Trimite cereri de stare receptoarelor de 2,4 GHz pentru VXE R1, AULA F75 și GameSir Cyclone 2 (XInput). Necesită acces de citire și scriere la hidraw.",
      "s.devBatteries.usbHelp": "Lipsesc bateriile? Verifică permisiunile USB",
      "s.devBatteries.usbRules": "Acest comutator nu acordă acces. Pe sistemele cu systemd-logind, cere administratorului să deschidă fișierul de mai jos și să adauge prima regulă și liniile pentru receptoarele tale.",
      "s.devBatteries.usbReload": "Reîncarcă regulile, apoi deconectează și reconectează receptoarele."
    }
  },
  "ar": {
    "strings": {
      "s.devBatteries.linuxReceivers": "قراءة مستوى البطارية عبر مستقبلات USB على لينكس",
      "s.devBatteries.linuxReceiversHint": "معطّل افتراضيًا. يرسل طلبات حالة إلى مستقبلات 2.4 غيغاهرتز لأجهزة VXE R1 وAULA F75 وGameSir Cyclone 2 (XInput). يتطلب إذن القراءة والكتابة على hidraw.",
      "s.devBatteries.usbHelp": "لا تظهر البطاريات؟ تحقّق من أذونات USB",
      "s.devBatteries.usbRules": "تفعيل هذا الخيار لا يمنح إذن الوصول. على الأنظمة التي تستخدم systemd-logind، اطلب من المسؤول فتح الملف التالي وإضافة القاعدة الأولى والأسطر الخاصة بمستقبلاتك.",
      "s.devBatteries.usbReload": "أعد تحميل القواعد، ثم افصل المستقبلات وأعد توصيلها."
    }
  },
  "fa": {
    "strings": {
      "s.devBatteries.linuxReceivers": "خواندن سطح باتری از گیرنده‌های USB در لینوکس",
      "s.devBatteries.linuxReceiversHint": "به‌طور پیش‌فرض خاموش است. درخواست وضعیت را به گیرنده‌های ۲٫۴ گیگاهرتزی VXE R1، AULA F75 و GameSir Cyclone 2 (XInput) می‌فرستد. به مجوز خواندن و نوشتن در hidraw نیاز دارد.",
      "s.devBatteries.usbHelp": "باتری‌ها نمایش داده نمی‌شوند؟ مجوزهای USB را بررسی کنید",
      "s.devBatteries.usbRules": "این گزینه مجوز دسترسی نمی‌دهد. در سیستم‌های دارای systemd-logind، از مدیر بخواهید فایل زیر را باز کند و قانون اول و خطوط مربوط به گیرنده‌های شما را اضافه کند.",
      "s.devBatteries.usbReload": "قوانین را دوباره بارگذاری کنید، سپس گیرنده‌ها را جدا و دوباره وصل کنید."
    }
  },
  "zh-Hant": {
    "strings": {
      "s.devBatteries.linuxReceivers": "在 Linux 上透過 USB 接收器讀取電量",
      "s.devBatteries.linuxReceiversHint": "預設關閉。向 VXE R1、AULA F75 和 GameSir Cyclone 2 (XInput) 的 2.4 GHz 接收器傳送狀態請求。需要 hidraw 讀寫權限。",
      "s.devBatteries.usbHelp": "看不到電池？請檢查 USB 權限",
      "s.devBatteries.usbRules": "此開關無法授予存取權限。在使用 systemd-logind 的系統上，請管理員開啟下列檔案，加入第一條規則及接收器對應的行。",
      "s.devBatteries.usbReload": "重新載入規則，然後拔下並重新插入接收器。"
    }
  }
}));
