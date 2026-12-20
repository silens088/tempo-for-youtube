# Tempo — скорость YouTube

Локальное расширение для Google Chrome, которое управляет скоростью видео на YouTube от 0,25× до 10×. Версия 1.4.3.

Tempo is a Chrome extension for adjusting YouTube playback speed from 0.25× to 10×.

**[Download Tempo (ZIP)](https://github.com/silens088/tempo-for-youtube/archive/refs/heads/main.zip)** · [Installation (EN)](#installation) · [Установка (RU)](#установка)

![Интерфейс Tempo](docs/tempo-preview.png)

## Installation

1. Click **[Download ZIP](https://github.com/silens088/tempo-for-youtube/archive/refs/heads/main.zip)**. Alternatively, open the repository's green **Code** menu and choose **Download ZIP**.
2. Extract the downloaded ZIP archive to a folder, typically named `tempo-for-youtube-main`. Open the extracted folder and locate `manifest.json` directly inside it. If your archive tool created an extra folder, open the inner folder.
3. Open Google Chrome on your computer. Type `chrome://extensions/` into the address bar and press Enter.
4. Turn on **Developer mode** in the top-right corner and click **Load unpacked**.
5. In the folder picker, select the extracted folder containing `manifest.json` and confirm. Tempo will appear in the list of extensions.
6. Open Chrome's extensions menu (the puzzle-piece icon) and pin Tempo to the toolbar. Open a YouTube video and click Tempo to change its speed.

Keep the extracted folder on your computer while using Tempo. Chrome runs the extension from that folder.

## Установка

1. Нажмите **[Скачать ZIP-архив Tempo](https://github.com/silens088/tempo-for-youtube/archive/refs/heads/main.zip)**. Также можно воспользоваться зелёной кнопкой **Code** на странице репозитория и выбрать **Download ZIP**.
2. Распакуйте скачанный ZIP-архив в удобное место на компьютере. Обычно получится папка `tempo-for-youtube-main`. Откройте её и убедитесь, что внутри находится файл `manifest.json`. Если появилась дополнительная вложенная папка, откройте её.
3. Запустите Google Chrome, введите `chrome://extensions/` в адресную строку и нажмите Enter.
4. Включите **Режим разработчика** (Developer mode) справа вверху. Нажмите **Загрузить распакованное расширение** (Load unpacked).
5. В открывшемся окне выберите распакованную папку, в которой лежит `manifest.json`. Подтвердите выбор папки. Tempo появится в списке расширений Chrome.
6. Откройте меню расширений (значок пазла возле адресной строки) и закрепите Tempo. Откройте видео на YouTube и нажмите на значок Tempo, чтобы изменить скорость.

Храните распакованную папку на компьютере, пока пользуетесь Tempo. Chrome загружает расширение из неё.

## Совместимость

- Разработано и проверено в настольной версии Google Chrome.
- Работает только с видеоплеером YouTube на доменах `youtube.com`, `www.youtube.com` и `m.youtube.com`. На других сайтах кнопки управления недоступны.
- Другие Chromium-браузеры, например Microsoft Edge, могут поддерживать расширения Chrome. Совместимость Tempo с ними пока отдельно не проверялась.

## Использование

- Откройте видео на YouTube и нажмите на значок Tempo. В верхней части окна появится текущая скорость видео.
- Выберите одну из шести основных скоростей 0,5×, 1×, 2×, 3×, 4× и 5×. Значок перемотки в конце ряда сразу включает 10×.
- Кнопки `−` и `+` по краям ползунка меняют скорость на 0,05× за нажатие, как и сам ползунок.
- Ползунок меняет скорость от 0,25× до 10× с шагом 0,05×. Новое значение применяется при отпускании ползунка или при управлении им клавишами.
- Кнопка «Сброс» рядом с точной настройкой возвращает значение 1×.
- Нажмите значок солнца или луны в верхнем правом углу, чтобы переключаться между светлой и тёмной темой. Выбор сохраняется при повторном открытии расширения.
- Кнопка RU/EN переключает язык интерфейса и формат чисел. Выбранный язык также сохраняется.
- Зелёная точка означает, что видео найдено, красная — что плеер недоступен. Серая точка отображается во время поиска видео.

Окно можно сразу закрыть. Выбранная скорость применяется к текущему видеоплееру. При следующем открытии Tempo считывает фактическое значение из плеера. При переходе к другому видео или перезагрузке страницы YouTube может сбросить скорость.

## Как проверить

1. Выберите обычный ролик с речью и запустите воспроизведение.
2. Проверьте 0,5× и 1×. Видео должно сначала замедлиться, затем вернуться к обычной скорости.
3. Проверьте 2×, 3× и 4×. Скорость должна меняться сразу.
4. Попробуйте 5× и нажмите на значок перемотки для переключения на 10×. На максимальной скорости кнопка увеличения отключается. На экстремальных скоростях речь может стать неразборчивой, а звук в некоторых условиях может пропадать.
5. Установите ползунком 2,7× или 3,35×, затем нажмите кнопки `−` и `+`. Проверьте изменение с шагом 0,05× и отображение значения.
6. Закройте и снова откройте Tempo. Проверьте, что панель показывает фактическую скорость ролика.
7. Вернитесь к 1×.
8. Переключите тему и язык кнопками в шапке, закройте и снова откройте Tempo. Выбранные настройки должны сохраниться.

На страницах без плеера Tempo показывает сообщение и отключает кнопки до появления видео.

## Обновление и удаление

Чтобы обновить Tempo, скачайте свежий ZIP-архив и распакуйте его. Скопируйте обновлённые файлы в папку, из которой уже загружено расширение. Откройте `chrome://extensions/` и нажмите кнопку обновления на карточке Tempo. Удалить расширение также можно с этой страницы.

## Как это работает

Расширение использует свойство `HTMLMediaElement.playbackRate` видеоплеера YouTube, как в исходном букмарклете. Разрешения `activeTab` и `scripting` дают доступ к активной вкладке при открытии Tempo. Вся логика выполняется локально. Дополнительные библиотеки, сервер и сборка не требуются.

## Конфиденциальность

Tempo не собирает и не отправляет историю просмотров, данные аккаунта или другую пользовательскую информацию. В локальном хранилище расширения сохраняются только выбранные язык и тема. Ссылка на LinkedIn открывается при нажатии на подпись автора.

Документация: [Установка и разработка расширений Chrome](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world), [HTMLMediaElement.playbackRate](https://developer.mozilla.org/ru/docs/Web/API/HTMLMediaElement/playbackRate).

## Автор

[Velichko Labs — LinkedIn](https://www.linkedin.com/in/vvvelichko/)
