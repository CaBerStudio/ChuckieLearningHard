/* Nội dung bài học. Thêm bài mới = thêm một object vào LESSONS (giữ nguyên id các bài cũ để không mất tiến độ).
   Loại câu hỏi: tfng (a: "T" | "F" | "NG"), mcq (a: vị trí đáp án đúng), gap (a: danh sách đáp án chấp nhận). */

window.LESSONS = [
  {
    id: "gameobject",
    week: 1,
    title: "What Is a GameObject?",
    topic: "Unity cơ bản",
    level: 1,
    paras: [
      "Every object you see in a Unity scene, such as a player, a tree, a camera or even a light, is a GameObject. However, a GameObject does very little on its own. It is best to think of it as an empty container. What the object looks like and how it behaves depend on the components attached to it.",
      "A component is a small piece of functionality. A Sprite Renderer draws a 2D image, a Rigidbody lets the physics system move the object, and an Audio Source plays sound. One component is always present: the Transform, which stores the object's position, rotation and scale. You cannot remove it, because every object must exist somewhere in the scene.",
      "Developers add their own behaviour by writing scripts. In Unity, a script is usually a C# class that inherits from MonoBehaviour, and it is attached to a GameObject like any other component. Unity calls certain methods automatically. Start runs once, just before the first frame in which the script is active, so it is a good place to set initial values. Update runs once every frame, which makes it suitable for checking input or moving a character.",
      "When the same object is needed many times, such as an enemy or a coin, building each copy by hand would be slow. Instead, developers save the object as a prefab, a reusable asset stored in the project. Each copy placed in a scene is called an instance. If the prefab is changed, its instances are updated too, which saves a great deal of time and keeps the game consistent."
    ],
    vocab: [
      { w: "container", pos: "n", vi: "vật chứa, cái hộp", ex: "A GameObject is an empty container for components." },
      { w: "component", pos: "n", vi: "thành phần", ex: "Add a Rigidbody component to make the ball fall." },
      { w: "attach", pos: "v", vi: "gắn vào", ex: "Attach the script to the player object." },
      { w: "behaviour", pos: "n", vi: "hành vi, cách hoạt động", ex: "The script controls the enemy's behaviour." },
      { w: "inherit", pos: "v", vi: "kế thừa", ex: "This class inherits from MonoBehaviour." },
      { w: "frame", pos: "n", vi: "khung hình", ex: "The game draws sixty frames every second." },
      { w: "initial", pos: "adj", vi: "ban đầu", ex: "Set the initial health to 100." },
      { w: "reusable", pos: "adj", vi: "tái sử dụng được", ex: "A prefab is a reusable asset." },
      { w: "instance", pos: "n", vi: "bản sao (của prefab, class)", ex: "The scene contains twenty instances of the coin." },
      { w: "consistent", pos: "adj", vi: "nhất quán, đồng đều", ex: "Prefabs keep every enemy consistent." }
    ],
    qs: [
      { t: "tfng", q: "A GameObject with no extra components can already move and play sound.", a: "F", why: "Đoạn A nói GameObject tự nó làm được rất ít, giống một cái hộp rỗng. Di chuyển và âm thanh là do component (đoạn B)." },
      { t: "tfng", q: "The Transform component can be removed from objects that never move.", a: "F", why: "Đoạn B: \"You cannot remove it\". Mọi object đều phải có vị trí trong scene." },
      { t: "tfng", q: "A scene with more than 1,000 GameObjects will run slowly.", a: "NG", why: "Bài không nhắc gì đến số lượng GameObject hay tốc độ chạy." },
      { t: "mcq", q: "When does the Start method run?", opts: ["Once every frame", "Once, just before the script's first active frame", "Every time the object moves", "When the game is closed"], a: 1, why: "Đoạn C: \"Start runs once, just before the first frame in which the script is active\"." },
      { t: "mcq", q: "Which heading best fits paragraph D?", opts: ["Writing your first script", "Reusing objects with prefabs", "How the physics system works", "Saving a project"], a: 1, why: "Đoạn D nói về prefab và việc dùng lại cùng một object nhiều lần." },
      { t: "gap", q: "The Transform stores an object's position, rotation and ____.", a: ["scale"], why: "Đoạn B: \"position, rotation and scale\"." },
      { t: "gap", q: "Each copy of a prefab placed in a scene is called an ____.", a: ["instance"], why: "Đoạn D: \"Each copy placed in a scene is called an instance\"." }
    ]
  },
  {
    id: "naming",
    week: 1,
    title: "Names That Explain Themselves",
    topic: "Viết code",
    level: 2,
    paras: [
      "Code is read far more often than it is written, so the names in a project matter. A shared style guide keeps a codebase tidy as it grows, and it helps new team members understand code they did not write. Unity's own advice for C# follows Microsoft's guidelines, but it also reminds teams to choose the rules that suit them and then apply those rules everywhere.",
      "The first decision is casing. In C#, local variables and method parameters are normally written in camel case, where the first word starts with a small letter, as in moveSpeed. Classes, methods and enums use Pascal case, where every word starts with a capital, as in PlayerController. Many teams also add a prefix to private fields, such as an underscore, so that a reader can tell them apart from local variables at a glance.",
      "The kind of word is just as important as its shape. Variables are things, so they should be nouns. A Boolean is the exception: it answers a yes or no question, so it reads better with a verb in front, as in isDead or hasKey. Methods perform actions, which means their names should begin with a verb, such as GetDirection or FindTarget. Abbreviations save a few keystrokes but cost clarity, so they are best avoided unless everyone knows them.",
      "A few smaller habits remove a surprising amount of ambiguity. A member should not repeat the name of its class: inside a Player class, Score is enough and PlayerScore is redundant. Interface names begin with a capital I followed by an adjective that describes an ability, for example IDamageable. Events are named with verb phrases, using the present tense for something that is about to happen and the past tense for something that has finished, such as DoorOpening and DoorOpened."
    ],
    vocab: [
      { w: "codebase", pos: "n", vi: "toàn bộ mã nguồn của dự án", ex: "The codebase has grown to 200 scripts." },
      { w: "guideline", pos: "n", vi: "hướng dẫn, nguyên tắc", ex: "The team follows Microsoft's naming guidelines." },
      { w: "casing", pos: "n", vi: "kiểu viết hoa/thường", ex: "Pascal casing is used for class names." },
      { w: "prefix", pos: "n", vi: "tiền tố", ex: "Private fields start with an underscore prefix." },
      { w: "abbreviation", pos: "n", vi: "từ viết tắt", ex: "Avoid abbreviations such as 'plrSpd'." },
      { w: "clarity", pos: "n", vi: "sự rõ ràng", ex: "Good names improve the clarity of the code." },
      { w: "ambiguity", pos: "n", vi: "sự mơ hồ, khó hiểu", ex: "A vague name creates ambiguity." },
      { w: "redundant", pos: "adj", vi: "thừa, lặp lại không cần thiết", ex: "The word 'Player' is redundant inside the Player class." },
      { w: "exception", pos: "n", vi: "ngoại lệ", ex: "Booleans are the exception to the noun rule." },
      { w: "apply", pos: "v", vi: "áp dụng", ex: "Apply the same rule in every file." }
    ],
    qs: [
      { t: "tfng", q: "Unity says every team must follow exactly the same naming rules.", a: "F", why: "Đoạn A: Unity nhắc các team \"choose the rules that suit them\" (chọn quy tắc phù hợp với mình)." },
      { t: "tfng", q: "In C#, method parameters are normally written in camel case.", a: "T", why: "Đoạn B: \"local variables and method parameters are normally written in camel case\"." },
      { t: "tfng", q: "Using an underscore prefix makes C# code run faster.", a: "NG", why: "Bài chỉ nói prefix giúp người đọc phân biệt field với biến cục bộ, không nói gì về tốc độ." },
      { t: "mcq", q: "Which name follows the advice for a Boolean variable?", opts: ["dead", "deadPlayer", "isDead", "Death"], a: 2, why: "Đoạn C: Boolean nên có động từ đứng trước, ví dụ isDead, hasKey." },
      { t: "mcq", q: "Which heading best fits paragraph C?", opts: ["Choosing between nouns and verbs", "Why style guides fail", "How to name files and folders", "Rules for events"], a: 0, why: "Đoạn C nói về loại từ: biến dùng danh từ, Boolean và method dùng động từ." },
      { t: "gap", q: "Inside a Player class, the name PlayerScore is described as ____.", a: ["redundant"], why: "Đoạn D: \"Score is enough and PlayerScore is redundant\"." },
      { t: "gap", q: "Interface names begin with a capital I followed by an ____ that describes an ability.", a: ["adjective"], why: "Đoạn D: \"a capital I followed by an adjective\"." }
    ]
  },
  {
    id: "runner2d",
    week: 1,
    title: "Building a 2D Endless Runner",
    topic: "Game 2D",
    level: 1,
    paras: [
      "The endless runner is one of the most popular types of mobile game. The character moves forward without stopping, and the player has only one job: avoid obstacles and collect coins for as long as possible. Because the controls are so simple, often a single touch, this kind of game is a good first project for someone learning a 2D engine.",
      "Most runners begin with the camera. A 2D game normally uses an orthographic camera, which shows objects at the same size however far away they are. The developer chooses a fixed resolution for testing, usually the landscape shape of a phone screen, and adjusts the camera so that the artwork fills the view without being cut off.",
      "Next comes the character. The artist often delivers every frame of the animation in one large image called a sprite sheet, which the developer slices into separate sprites. To make the character fall, the developer adds a Rigidbody 2D component, which puts the object under the control of the physics system. A short script then pushes the character upwards while the player holds a finger on the screen. When the finger is lifted, gravity pulls the character down again.",
      "Without boundaries, the character would simply fly off the screen. The floor and the ceiling are therefore given colliders, invisible shapes that the physics system treats as solid. Finally, the developer decides the order in which things are drawn. Sorting layers make sure that the character appears in front of the background and not behind it. Small touches, such as a particle system that produces flames, make the movement feel alive."
    ],
    vocab: [
      { w: "obstacle", pos: "n", vi: "chướng ngại vật", ex: "Jump over each obstacle to survive." },
      { w: "collect", pos: "v", vi: "thu thập, nhặt", ex: "Collect coins to buy a new character." },
      { w: "resolution", pos: "n", vi: "độ phân giải", ex: "The game is tested at a resolution of 1136 by 640." },
      { w: "landscape", pos: "adj", vi: "(màn hình) nằm ngang", ex: "The game is played in landscape mode." },
      { w: "adjust", pos: "v", vi: "điều chỉnh", ex: "Adjust the camera size to fit the art." },
      { w: "slice", pos: "v", vi: "cắt thành từng phần", ex: "Slice the sprite sheet into eight frames." },
      { w: "gravity", pos: "n", vi: "trọng lực", ex: "Gravity pulls the character down." },
      { w: "boundary", pos: "n", vi: "ranh giới, giới hạn", ex: "The floor is the lower boundary of the level." },
      { w: "invisible", pos: "adj", vi: "vô hình, không nhìn thấy", ex: "A collider is an invisible shape." },
      { w: "solid", pos: "adj", vi: "rắn, đặc (không đi xuyên qua được)", ex: "The wall is solid, so the player cannot pass." }
    ],
    qs: [
      { t: "tfng", q: "In an endless runner, the player usually controls how fast the character moves forward.", a: "F", why: "Đoạn A: nhân vật tự chạy không dừng, người chơi chỉ né vật cản và nhặt xu." },
      { t: "tfng", q: "An orthographic camera makes distant objects look smaller.", a: "F", why: "Đoạn B: camera orthographic hiển thị object cùng kích thước dù xa hay gần." },
      { t: "tfng", q: "Endless runners earn more money than other mobile games.", a: "NG", why: "Bài chỉ nói thể loại này phổ biến, không so sánh doanh thu." },
      { t: "mcq", q: "What does the Rigidbody 2D component do?", opts: ["It cuts a sprite sheet into frames", "It draws the character on screen", "It lets the physics system control the object", "It plays the jetpack sound"], a: 2, why: "Đoạn C: Rigidbody 2D \"puts the object under the control of the physics system\"." },
      { t: "mcq", q: "Which heading best fits paragraph D?", opts: ["Choosing a camera", "Animating the hero", "Limits, draw order and effects", "Publishing the game"], a: 2, why: "Đoạn D nói về collider (giới hạn), sorting layer (thứ tự vẽ) và particle (hiệu ứng)." },
      { t: "gap", q: "One large image that contains every frame of an animation is called a sprite ____.", a: ["sheet"], why: "Đoạn C: \"one large image called a sprite sheet\"." },
      { t: "gap", q: "Sorting ____ make sure the character appears in front of the background.", a: ["layers", "layer"], why: "Đoạn D: \"Sorting layers make sure that the character appears in front of the background\"." }
    ]
  },
  {
    id: "ui-screens",
    week: 2,
    title: "One Interface, Every Screen",
    topic: "UI",
    level: 2,
    paras: [
      "A menu that looks perfect on the developer's monitor can fall apart on a real device. Phones, tablets and PC monitors differ in both size and shape, so a button that sits neatly in the corner of one screen may be cut off on another. Unity's UI system was designed to deal with this problem, but only if the developer understands a few of its ideas.",
      "Every interface element lives inside a Canvas, the root object of the UI. When the first element is created, Unity also adds an EventSystem, which receives input such as touches and clicks and sends it to the correct element. The elements themselves do not use the ordinary Transform. They use a Rect Transform, which describes a rectangle with a width and a height as well as a position.",
      "Two settings on the Rect Transform do most of the work. Anchors attach an element to a point, or to the edges, of its parent. A health bar anchored to the top-left corner stays in that corner whatever the shape of the screen. Anchors can also be split so that an element stretches with its parent. The pivot is the point around which the element rotates and scales.",
      "Anchors control position, but not size. For that, the Canvas has a Canvas Scaler. In its most useful mode, the developer enters a reference resolution, and Unity enlarges or shrinks the whole interface to match the actual screen. One problem remains: a stretched button looks ugly because its rounded corners are distorted. The solution is 9-slice scaling, which divides the image into nine parts and stretches only the middle ones, so the corners keep their original shape."
    ],
    vocab: [
      { w: "interface", pos: "n", vi: "giao diện", ex: "The interface must work on phones and tablets." },
      { w: "device", pos: "n", vi: "thiết bị", ex: "Test the menu on a real device." },
      { w: "differ", pos: "v", vi: "khác nhau", ex: "Screens differ in size and shape." },
      { w: "element", pos: "n", vi: "phần tử", ex: "Each button is a UI element." },
      { w: "rectangle", pos: "n", vi: "hình chữ nhật", ex: "A Rect Transform describes a rectangle." },
      { w: "anchor", pos: "n", vi: "điểm neo", ex: "Set the anchor to the top-left corner." },
      { w: "stretch", pos: "v", vi: "kéo giãn", ex: "The panel stretches to fill the screen." },
      { w: "enlarge", pos: "v", vi: "phóng to", ex: "Unity enlarges the UI on bigger screens." },
      { w: "shrink", pos: "v", vi: "thu nhỏ", ex: "The text shrinks on small phones." },
      { w: "distorted", pos: "adj", vi: "bị méo, biến dạng", ex: "The stretched corners look distorted." }
    ],
    qs: [
      { t: "tfng", q: "Unity adds an EventSystem automatically when the first UI element is created.", a: "T", why: "Đoạn B: \"When the first element is created, Unity also adds an EventSystem\"." },
      { t: "tfng", q: "UI elements use the same Transform component as other GameObjects.", a: "F", why: "Đoạn B: UI không dùng Transform thường mà dùng Rect Transform." },
      { t: "tfng", q: "Most players prefer menus placed at the bottom of the screen.", a: "NG", why: "Bài không nói gì về sở thích của người chơi." },
      { t: "mcq", q: "What is the main job of the Canvas Scaler?", opts: ["To send clicks to the correct button", "To resize the interface for the actual screen", "To rotate elements around a point", "To keep corners sharp"], a: 1, why: "Đoạn D: Unity \"enlarges or shrinks the whole interface to match the actual screen\"." },
      { t: "mcq", q: "Which heading best fits paragraph C?", opts: ["Anchors and pivots", "Why screens differ", "Importing images", "Testing on a tablet"], a: 0, why: "Đoạn C giải thích anchor và pivot của Rect Transform." },
      { t: "gap", q: "The ____ is the point around which an element rotates and scales.", a: ["pivot"], why: "Đoạn C, câu cuối." },
      { t: "gap", q: "With 9-slice scaling, the ____ of a button keep their original shape.", a: ["corners", "corner"], why: "Đoạn D: \"so the corners keep their original shape\"." }
    ]
  },
  {
    id: "scriptableobject",
    week: 2,
    title: "Keeping Data Apart from Behaviour",
    topic: "Unity nâng cao",
    level: 2,
    paras: [
      "Imagine a shop in a role-playing game that sells fifty different swords. Each sword has a name, a description, an icon, a price and a damage value. A beginner might type these numbers directly into scripts, or copy them onto every sword object in the scene. Both approaches work at first, but they become painful when a designer wants to change a price and nobody remembers where it is stored.",
      "Unity offers a cleaner solution called a ScriptableObject. Like a MonoBehaviour, it is a class written in C#. Unlike a MonoBehaviour, it is never attached to a GameObject. Instead, it is saved in the project as an asset, in the same way as an image or a sound. Its purpose is to hold data that many objects share.",
      "Creating one takes only a few steps. The developer writes a class that inherits from ScriptableObject and gives it the fields the sword needs. Adding the CreateAssetMenu attribute places a new entry in the editor's Create menu, so a designer can produce a sword asset with one click and fill in its values in the Inspector, without opening any code. The fields are normally kept private and exposed to the Inspector with the SerializeField attribute, while other scripts read them through properties.",
      "The benefits appear quickly. A script that displays a sword no longer contains any numbers. It simply holds a reference to a sword asset, and swapping that asset for another changes everything the player sees. Because many objects point to one asset and do not keep their own copies, the game also uses less memory. Most importantly, programmers and designers can work at the same time without getting in each other's way."
    ],
    vocab: [
      { w: "approach", pos: "n", vi: "cách tiếp cận, cách làm", ex: "Both approaches work for small games." },
      { w: "purpose", pos: "n", vi: "mục đích", ex: "Its purpose is to hold shared data." },
      { w: "attribute", pos: "n", vi: "thuộc tính (đánh dấu trong code)", ex: "Add the SerializeField attribute to the field." },
      { w: "expose", pos: "v", vi: "để lộ ra, cho hiển thị", ex: "Expose the field in the Inspector." },
      { w: "property", pos: "n", vi: "thuộc tính (get/set)", ex: "Other scripts read the price through a property." },
      { w: "reference", pos: "n", vi: "tham chiếu", ex: "The script holds a reference to the asset." },
      { w: "swap", pos: "v", vi: "đổi, hoán đổi", ex: "Swap the asset to show a different sword." },
      { w: "benefit", pos: "n", vi: "lợi ích", ex: "The main benefit is easier teamwork." },
      { w: "memory", pos: "n", vi: "bộ nhớ", ex: "Shared assets use less memory." },
      { w: "display", pos: "v", vi: "hiển thị", ex: "The panel displays the sword's icon." }
    ],
    qs: [
      { t: "tfng", q: "A ScriptableObject must be attached to a GameObject before it can be used.", a: "F", why: "Đoạn B: \"it is never attached to a GameObject\"." },
      { t: "tfng", q: "A designer can create a sword asset without opening any code.", a: "T", why: "Đoạn C: designer tạo asset bằng một cú click và điền giá trị trong Inspector \"without opening any code\"." },
      { t: "tfng", q: "ScriptableObjects were first added to Unity in 2012.", a: "NG", why: "Bài không nhắc đến thời điểm ScriptableObject ra đời." },
      { t: "mcq", q: "Why does using shared assets reduce memory use?", opts: ["Assets are stored on a server", "Objects point to one asset and keep no copies of their own", "The fields are private", "Designers delete unused swords"], a: 1, why: "Đoạn D: \"many objects point to one asset and do not keep their own copies\"." },
      { t: "mcq", q: "Which heading best fits paragraph A?", opts: ["The problem with scattered data", "How to write a property", "A faster physics system", "Selling games in a shop"], a: 0, why: "Đoạn A mô tả vấn đề: số liệu nằm rải rác trong script và trong scene." },
      { t: "gap", q: "The ____ attribute adds a new entry to the editor's Create menu.", a: ["createassetmenu"], why: "Đoạn C: \"Adding the CreateAssetMenu attribute places a new entry in the editor's Create menu\"." },
      { t: "gap", q: "A display script holds a ____ to a sword asset.", a: ["reference"], why: "Đoạn D: \"It simply holds a reference to a sword asset\"." }
    ]
  },
  {
    id: "bem",
    week: 2,
    title: "Naming Styles with BEM",
    topic: "UI",
    level: 2,
    paras: [
      "Style sheets describe how an interface looks: its colours, sizes and spacing. They are easy to write and hard to maintain. After a few months, a large project may contain hundreds of class names, and nobody is sure which ones are still in use or what will break if one is changed. A naming convention is the usual cure.",
      "The simplest convention is to write every class name in small letters and join the words with hyphens, as in main-menu. This matches the way style properties themselves are written, so the whole file looks consistent. For a small project this may be all that is needed. Unity's own style guidance suggests the same hyphenated form for the USS files used by UI Toolkit, its newer interface system.",
      "Larger interfaces benefit from a stricter system called BEM, which stands for Block, Element, Modifier. A block is a component that makes sense on its own, such as a health bar. An element is a part of a block that has no meaning outside it, and its name joins the two with a double underscore: health-bar__fill. A modifier is a variation of a block or an element, written with a double hyphen: health-bar--low for the state when the player is nearly dead.",
      "The names are long, but they carry information. From the class name alone, a developer can tell what a rule does, where it may be used, and how it is related to the classes around it. A second piece of advice is to separate the names used for styling from the names used by code. If a script finds a button through a class that also controls its colour, a harmless visual change can break the game. A dedicated prefix for script hooks prevents this kind of accident."
    ],
    vocab: [
      { w: "maintain", pos: "v", vi: "bảo trì, duy trì", ex: "Large style sheets are hard to maintain." },
      { w: "convention", pos: "n", vi: "quy ước", ex: "The team agreed on a naming convention." },
      { w: "hyphen", pos: "n", vi: "dấu gạch nối (-)", ex: "Join the words with a hyphen." },
      { w: "strict", pos: "adj", vi: "nghiêm ngặt, chặt chẽ", ex: "BEM is a strict naming system." },
      { w: "modifier", pos: "n", vi: "phần bổ nghĩa, biến thể", ex: "The modifier changes the bar's colour." },
      { w: "variation", pos: "n", vi: "biến thể", ex: "A red button is a variation of the normal one." },
      { w: "separate", pos: "v", vi: "tách riêng", ex: "Separate style names from script names." },
      { w: "harmless", pos: "adj", vi: "vô hại", ex: "It looked like a harmless change." },
      { w: "dedicated", pos: "adj", vi: "dành riêng cho", ex: "Use a dedicated prefix for script hooks." },
      { w: "prevent", pos: "v", vi: "ngăn ngừa", ex: "Clear names prevent mistakes." }
    ],
    qs: [
      { t: "tfng", q: "Style sheets are described as difficult to write.", a: "F", why: "Đoạn A: \"They are easy to write and hard to maintain\" (dễ viết, khó bảo trì)." },
      { t: "tfng", q: "Hyphenated class names match the way style properties are written.", a: "T", why: "Đoạn B: \"This matches the way style properties themselves are written\"." },
      { t: "tfng", q: "BEM was invented by a game studio.", a: "NG", why: "Bài không nói ai đã tạo ra BEM." },
      { t: "mcq", q: "In BEM, what does health-bar--low represent?", opts: ["A block", "An element", "A modifier", "A script hook"], a: 2, why: "Đoạn C: modifier viết với hai dấu gạch nối, ví dụ health-bar--low." },
      { t: "mcq", q: "Why should styling names and script names be kept apart?", opts: ["Long names are slow to type", "A visual change could otherwise break the code", "Scripts cannot read class names", "Designers do not understand BEM"], a: 1, why: "Đoạn D: nếu script tìm nút qua class dùng để tô màu thì đổi giao diện có thể làm hỏng game." },
      { t: "gap", q: "An element name joins the block and the element with a double ____.", a: ["underscore"], why: "Đoạn C: \"its name joins the two with a double underscore\"." },
      { t: "gap", q: "BEM stands for Block, Element, ____.", a: ["modifier"], why: "Đoạn C: \"Block, Element, Modifier\"." }
    ]
  },
  {
    id: "core-loop",
    week: 3,
    title: "The Core Loop",
    topic: "Game design",
    level: 1,
    paras: [
      "Every successful game has a small set of actions that the player repeats again and again. Designers call this the core loop. In a puzzle game the loop might be: study the board, make a move, watch the result. In an action game it might be: find an enemy, fight, collect the reward. If these few seconds are not enjoyable, no amount of content will save the game.",
      "For this reason, experienced designers build the core loop first. They make a rough prototype with simple shapes and no artwork, and they play it for hours. Only when the basic action feels good do they add levels, stories and menus. Beginners often do the opposite: they spend months on beautiful art and discover too late that the game is boring to play.",
      "A strong loop usually has three parts. First there is a clear goal, so the player always knows what to do next. Then there is a challenge that requires some skill or thought. Finally there is a reward, which may be points, a new item, or simply a satisfying sound and animation. The reward gives the player a reason to begin the loop again.",
      "Good games also place one loop inside another. The short loop lasts a few seconds, the middle loop lasts a level or a match, and the long loop lasts for days as the player unlocks new characters or worlds. Mobile games depend heavily on the long loop because they need players to return tomorrow. Even so, the short loop remains the foundation. Players will not come back for a daily reward if the game itself is no fun."
    ],
    vocab: [
      { w: "repeat", pos: "v", vi: "lặp lại", ex: "Players repeat the same actions many times." },
      { w: "reward", pos: "n", vi: "phần thưởng", ex: "The reward for winning is fifty coins." },
      { w: "prototype", pos: "n", vi: "bản mẫu thử", ex: "Build a prototype before making the art." },
      { w: "rough", pos: "adj", vi: "thô, sơ sài", ex: "A rough version is enough for testing." },
      { w: "challenge", pos: "n", vi: "thử thách", ex: "Each level offers a new challenge." },
      { w: "require", pos: "v", vi: "đòi hỏi, cần", ex: "The puzzle requires careful thought." },
      { w: "satisfying", pos: "adj", vi: "thỏa mãn, đã", ex: "The sound of collecting coins is satisfying." },
      { w: "unlock", pos: "v", vi: "mở khóa", ex: "Unlock a new world after level ten." },
      { w: "depend", pos: "v", vi: "phụ thuộc", ex: "Mobile games depend on returning players." },
      { w: "foundation", pos: "n", vi: "nền tảng", ex: "The short loop is the foundation of the game." }
    ],
    qs: [
      { t: "tfng", q: "A large amount of content can make up for a weak core loop.", a: "F", why: "Đoạn A: nếu vài giây cốt lõi không vui thì \"no amount of content will save the game\"." },
      { t: "tfng", q: "Experienced designers test the basic action before adding levels and menus.", a: "T", why: "Đoạn B: chỉ khi hành động cơ bản đã hay thì họ mới thêm màn chơi, cốt truyện, menu." },
      { t: "tfng", q: "Puzzle games are easier to design than action games.", a: "NG", why: "Bài lấy hai thể loại làm ví dụ nhưng không so sánh độ khó khi thiết kế." },
      { t: "mcq", q: "According to the text, what do beginners often do?", opts: ["They test the game for hours", "They make the art first and find the game dull later", "They copy another game's loop", "They forget to add sound"], a: 1, why: "Đoạn B: người mới thường dành nhiều tháng làm hình đẹp rồi mới thấy game chán." },
      { t: "mcq", q: "Which heading best fits paragraph D?", opts: ["Loops within loops", "Making a prototype", "Three kinds of reward", "Why art matters"], a: 0, why: "Đoạn D nói về các vòng lặp ngắn, vừa, dài lồng vào nhau." },
      { t: "gap", q: "A strong loop has a clear goal, a challenge and a ____.", a: ["reward"], why: "Đoạn C liệt kê ba phần: goal, challenge, reward." },
      { t: "gap", q: "Mobile games depend heavily on the ____ loop.", a: ["long"], why: "Đoạn D: \"Mobile games depend heavily on the long loop\"." }
    ]
  },
  {
    id: "scene3d",
    week: 3,
    title: "What Makes a 3D Scene",
    topic: "Game 3D",
    level: 2,
    paras: [
      "A 3D scene can look complicated, but it is built from only a few kinds of thing. The first is the mesh. A mesh is the shape of an object, described by points called vertices. The vertices are connected to form triangles, and thousands of triangles together create the surface of a character, a car or a mountain. More triangles give a smoother shape, but they also give the device more work to do.",
      "A mesh on its own has no colour. Its appearance comes from a material, which tells the engine how the surface should react to light. A material may be shiny like metal or dull like cloth. It normally uses one or more textures, which are flat images wrapped around the mesh, and a shader, a small program that calculates the final colour of every pixel.",
      "Nothing is visible without light. A directional light behaves like the sun: its rays are parallel and reach every object in the scene, so only its angle matters, not its position. Point lights and spot lights work like lamps and torches. Lighting can be calculated while the game runs, which is flexible but expensive, or it can be baked, meaning that it is calculated in advance and stored in images. Baked lighting is fast, which makes it popular on phones, but it cannot change during play.",
      "Finally, the camera decides what the player sees. A 3D game normally uses a perspective camera, which makes distant objects appear smaller, just as the human eye does. Its field of view controls how wide the picture is. A wide field of view shows more of the world and suits fast action games, while a narrow one feels closer and calmer."
    ],
    vocab: [
      { w: "surface", pos: "n", vi: "bề mặt", ex: "The material changes how the surface looks." },
      { w: "smooth", pos: "adj", vi: "mượt, trơn", ex: "More triangles create a smoother shape." },
      { w: "appearance", pos: "n", vi: "vẻ ngoài", ex: "A material defines the object's appearance." },
      { w: "react", pos: "v", vi: "phản ứng", ex: "Metal reacts strongly to light." },
      { w: "calculate", pos: "v", vi: "tính toán", ex: "The shader calculates each pixel's colour." },
      { w: "parallel", pos: "adj", vi: "song song", ex: "The sun's rays are parallel." },
      { w: "flexible", pos: "adj", vi: "linh hoạt", ex: "Real-time lighting is flexible." },
      { w: "expensive", pos: "adj", vi: "tốn kém (tài nguyên máy)", ex: "Shadows are expensive on mobile." },
      { w: "in advance", pos: "adv", vi: "trước, từ trước", ex: "Baked lighting is calculated in advance." },
      { w: "distant", pos: "adj", vi: "ở xa", ex: "Distant mountains appear smaller." }
    ],
    qs: [
      { t: "tfng", q: "Adding triangles to a mesh makes it both smoother and heavier for the device.", a: "T", why: "Đoạn A: nhiều tam giác hơn thì hình mượt hơn nhưng thiết bị phải làm việc nhiều hơn." },
      { t: "tfng", q: "The position of a directional light changes how the scene is lit.", a: "F", why: "Đoạn C: với directional light \"only its angle matters, not its position\"." },
      { t: "tfng", q: "Baked lighting is used in most console games.", a: "NG", why: "Bài chỉ nói baked lighting phổ biến trên điện thoại, không nhắc đến console." },
      { t: "mcq", q: "What is a shader?", opts: ["A flat image wrapped around a mesh", "A small program that calculates pixel colours", "A kind of light", "A point in a mesh"], a: 1, why: "Đoạn B: \"a shader, a small program that calculates the final colour of every pixel\"." },
      { t: "mcq", q: "What is the disadvantage of baked lighting?", opts: ["It is slow on phones", "It needs many textures", "It cannot change during play", "It makes objects look flat"], a: 2, why: "Đoạn C: baked lighting nhanh nhưng \"cannot change during play\"." },
      { t: "gap", q: "The points that describe a mesh are called ____.", a: ["vertices", "vertexes"], why: "Đoạn A: \"described by points called vertices\"." },
      { t: "gap", q: "A ____ camera makes distant objects appear smaller.", a: ["perspective"], why: "Đoạn D: \"a perspective camera, which makes distant objects appear smaller\"." }
    ]
  },
  {
    id: "mobile-to-pc",
    week: 3,
    title: "From Phone to PC",
    topic: "Mobile & PC",
    level: 2,
    paras: [
      "A game that succeeds on mobile often gets a second life on PC. Bringing it across is called porting, and it is rarely as simple as pressing a different build button. The two platforms differ in how people play, what they expect and what the hardware can do.",
      "The most obvious difference is input. A phone has a touch screen, so mobile games use taps, swipes and large on-screen buttons. A PC player has a mouse and keyboard, and often a controller as well. Buttons designed for thumbs look enormous on a monitor, and actions that felt natural with a swipe may need a completely new design. PC players also expect to change the controls to suit themselves, so a menu for rebinding keys is almost essential.",
      "Screens are the second issue. A mobile game is usually built for one orientation and a narrow range of shapes. A PC game must cope with many resolutions, from small laptops to very wide monitors, and players expect to choose between windowed and full-screen modes. A settings menu with options for resolution and graphics quality is standard on PC, although mobile players almost never see one.",
      "Performance works in the opposite direction. On a phone, the developer fights for every frame, because the processor is weak and heavy work drains the battery and heats the device. A PC is far more powerful, which leaves room for better shadows, sharper textures and more objects on screen. However, PC hardware varies enormously, so the game must still run acceptably on older machines. Finally, the business changes. Many mobile games are free and earn money from advertisements, whereas PC players are more used to paying once and are less tolerant of adverts."
    ],
    vocab: [
      { w: "platform", pos: "n", vi: "nền tảng (thiết bị, hệ máy)", ex: "The game runs on three platforms." },
      { w: "expect", pos: "v", vi: "mong đợi", ex: "PC players expect a settings menu." },
      { w: "obvious", pos: "adj", vi: "rõ ràng, dễ thấy", ex: "The most obvious difference is input." },
      { w: "enormous", pos: "adj", vi: "rất lớn, khổng lồ", ex: "The buttons look enormous on a monitor." },
      { w: "essential", pos: "adj", vi: "thiết yếu, cần thiết", ex: "Key rebinding is essential on PC." },
      { w: "orientation", pos: "n", vi: "hướng màn hình (ngang/dọc)", ex: "The game supports portrait orientation only." },
      { w: "cope with", pos: "v", vi: "xử lý được, đối phó với", ex: "The UI must cope with wide monitors." },
      { w: "drain", pos: "v", vi: "làm cạn (pin)", ex: "Heavy effects drain the battery." },
      { w: "vary", pos: "v", vi: "thay đổi, khác nhau", ex: "PC hardware varies enormously." },
      { w: "tolerant", pos: "adj", vi: "chấp nhận, chịu được", ex: "PC players are less tolerant of adverts." }
    ],
    qs: [
      { t: "tfng", q: "Porting a mobile game to PC usually only requires changing the build settings.", a: "F", why: "Đoạn A: việc này \"rarely as simple as pressing a different build button\"." },
      { t: "tfng", q: "PC players expect to be able to change the controls.", a: "T", why: "Đoạn B: \"PC players also expect to change the controls to suit themselves\"." },
      { t: "tfng", q: "Controllers are more popular than keyboards among PC players.", a: "NG", why: "Bài chỉ nói người chơi PC có chuột, bàn phím và thường có cả tay cầm, không so sánh độ phổ biến." },
      { t: "mcq", q: "Why is performance a bigger concern on phones?", opts: ["Phones have larger screens", "The processor is weak and heavy work uses battery and creates heat", "Mobile players use controllers", "Phones need a settings menu"], a: 1, why: "Đoạn D: bộ xử lý yếu, việc nặng làm hao pin và nóng máy." },
      { t: "mcq", q: "Which heading best fits paragraph C?", opts: ["Earning money on PC", "Handling many screen sizes", "Designing for thumbs", "Saving battery"], a: 1, why: "Đoạn C nói về độ phân giải, chế độ cửa sổ và menu cài đặt đồ họa." },
      { t: "gap", q: "Bringing a game from one platform to another is called ____.", a: ["porting"], why: "Đoạn A: \"Bringing it across is called porting\"." },
      { t: "gap", q: "Many mobile games are free and earn money from ____.", a: ["advertisements", "adverts", "ads"], why: "Đoạn D: \"earn money from advertisements\"." }
    ]
  },
  {
    id: "bug-report",
    week: 4,
    title: "How to Write a Useful Bug Report",
    topic: "Nghề làm game",
    level: 1,
    paras: [
      "Every game has bugs, and finding them is only half the work. A bug that is badly described may never be fixed, because the programmer cannot make it happen again. A good bug report saves hours, and writing one is a skill that testers and developers both need.",
      "A report begins with a short, specific title. \"Game broken\" tells the reader nothing. \"Game freezes when the player opens the shop during a boss fight\" tells them where to look. Many teams also put the version number at the start of the title, so that everybody knows which build contains the problem.",
      "The most important section is the list of steps to reproduce the bug. These should be numbered and written as simple instructions, one action per step, beginning from a known point such as the main menu. After the steps, the writer describes the expected result and the actual result. The difference between the two is the bug. It also helps to say how often the problem occurs. A bug that appears every time is much easier to investigate than one that appears once in twenty attempts.",
      "Finally, a report should include evidence and context. A screenshot or a short video is often clearer than a paragraph of text. The device model and the version of the operating system matter too, since some bugs occur only on certain hardware. Good reports avoid opinions and guesses. The tester's job is to describe exactly what happened, and the programmer's job is to find out why."
    ],
    vocab: [
      { w: "describe", pos: "v", vi: "mô tả", ex: "Describe the problem in one sentence." },
      { w: "specific", pos: "adj", vi: "cụ thể", ex: "Give the bug a specific title." },
      { w: "freeze", pos: "v", vi: "bị đứng, treo", ex: "The game freezes on the loading screen." },
      { w: "reproduce", pos: "v", vi: "tái hiện (lỗi)", ex: "I can reproduce the crash every time." },
      { w: "expected", pos: "adj", vi: "(kết quả) mong đợi", ex: "Expected result: the shop opens." },
      { w: "actual", pos: "adj", vi: "(kết quả) thực tế", ex: "Actual result: the screen turns black." },
      { w: "occur", pos: "v", vi: "xảy ra", ex: "The bug occurs only on older phones." },
      { w: "investigate", pos: "v", vi: "điều tra, tìm hiểu", ex: "The programmer will investigate the crash." },
      { w: "attempt", pos: "n", vi: "lần thử", ex: "It crashed on the third attempt." },
      { w: "evidence", pos: "n", vi: "bằng chứng", ex: "Attach a video as evidence." }
    ],
    qs: [
      { t: "tfng", q: "A programmer may be unable to fix a bug that cannot be made to happen again.", a: "T", why: "Đoạn A: lỗi mô tả kém có thể không bao giờ được sửa vì lập trình viên không tái hiện được." },
      { t: "tfng", q: "The steps to reproduce should start from wherever the tester happened to be.", a: "F", why: "Đoạn C: các bước nên bắt đầu từ một điểm đã biết, ví dụ main menu." },
      { t: "tfng", q: "Most bug reports are written by programmers.", a: "NG", why: "Bài nói cả tester và developer đều cần kỹ năng này, không nói ai viết nhiều hơn." },
      { t: "mcq", q: "Why do many teams put the version number in the title?", opts: ["To make the title longer", "So everyone knows which build has the problem", "Because the store requires it", "To show who found the bug"], a: 1, why: "Đoạn B: \"so that everybody knows which build contains the problem\"." },
      { t: "mcq", q: "What should a good report avoid?", opts: ["Screenshots", "Numbered steps", "Opinions and guesses", "The device model"], a: 2, why: "Đoạn D: \"Good reports avoid opinions and guesses\"." },
      { t: "gap", q: "The bug is the difference between the expected result and the ____ result.", a: ["actual"], why: "Đoạn C: người viết mô tả expected result và actual result, khác biệt giữa hai cái là bug." },
      { t: "gap", q: "A screenshot or a short ____ is often clearer than a paragraph of text.", a: ["video"], why: "Đoạn D: \"A screenshot or a short video is often clearer\"." }
    ]
  }
];

/* Từ học thuật (hay gặp trong IELTS). Người học tự thêm vào bộ thẻ, mỗi lần 10 từ. */
window.ACADEMIC = [
  { w: "analyse", pos: "v", vi: "phân tích", ex: "We analysed the test results." },
  { w: "assume", pos: "v", vi: "giả định, cho rằng", ex: "Do not assume the player reads the tutorial." },
  { w: "available", pos: "adj", vi: "có sẵn", ex: "The update is available today." },
  { w: "concept", pos: "n", vi: "khái niệm", ex: "The concept of a core loop is simple." },
  { w: "define", pos: "v", vi: "định nghĩa, xác định", ex: "Define the goal of each level." },
  { w: "establish", pos: "v", vi: "thiết lập", ex: "The studio established clear rules." },
  { w: "estimate", pos: "v", vi: "ước tính", ex: "We estimate two weeks for this feature." },
  { w: "factor", pos: "n", vi: "yếu tố", ex: "Price is an important factor." },
  { w: "function", pos: "n", vi: "chức năng", ex: "The main function of the menu is navigation." },
  { w: "identify", pos: "v", vi: "xác định, nhận ra", ex: "Testers identified three serious bugs." },
  { w: "indicate", pos: "v", vi: "chỉ ra, cho thấy", ex: "The data indicates that level five is too hard." },
  { w: "issue", pos: "n", vi: "vấn đề", ex: "The team fixed a memory issue." },
  { w: "method", pos: "n", vi: "phương pháp", ex: "There are several methods of saving data." },
  { w: "occur", pos: "v", vi: "xảy ra", ex: "The error occurs at startup." },
  { w: "process", pos: "n", vi: "quy trình, quá trình", ex: "Releasing a game is a long process." },
  { w: "respond", pos: "v", vi: "phản hồi", ex: "The button responds to a touch." },
  { w: "significant", pos: "adj", vi: "đáng kể", ex: "There was a significant drop in frame rate." },
  { w: "similar", pos: "adj", vi: "tương tự", ex: "The two levels are similar." },
  { w: "source", pos: "n", vi: "nguồn", ex: "Adverts are the main source of income." },
  { w: "structure", pos: "n", vi: "cấu trúc", ex: "The folder structure is easy to follow." },
  { w: "achieve", pos: "v", vi: "đạt được", ex: "The game achieved one million downloads." },
  { w: "affect", pos: "v", vi: "ảnh hưởng đến", ex: "Lighting affects performance." },
  { w: "appropriate", pos: "adj", vi: "phù hợp", ex: "Choose an appropriate font size." },
  { w: "aspect", pos: "n", vi: "khía cạnh", ex: "Sound is an important aspect of game feel." },
  { w: "complex", pos: "adj", vi: "phức tạp", ex: "The boss has a complex attack pattern." },
  { w: "consequence", pos: "n", vi: "hậu quả, hệ quả", ex: "Every choice has a consequence." },
  { w: "feature", pos: "n", vi: "tính năng", ex: "Multiplayer is a new feature." },
  { w: "focus", pos: "v", vi: "tập trung", ex: "Focus on the core loop first." },
  { w: "impact", pos: "n", vi: "tác động", ex: "The patch had a big impact on balance." },
  { w: "maintain", pos: "v", vi: "duy trì", ex: "It is hard to maintain sixty frames per second." },
  { w: "obtain", pos: "v", vi: "có được, thu được", ex: "Players obtain keys from chests." },
  { w: "potential", pos: "adj", vi: "tiềm năng", ex: "We listed the potential risks." },
  { w: "previous", pos: "adj", vi: "trước đó", ex: "The previous version had fewer levels." },
  { w: "primary", pos: "adj", vi: "chính, chủ yếu", ex: "Our primary platform is Android." },
  { w: "range", pos: "n", vi: "phạm vi, khoảng", ex: "The enemy attacks from a long range." },
  { w: "region", pos: "n", vi: "khu vực", ex: "The game launched in one region first." },
  { w: "relevant", pos: "adj", vi: "liên quan", ex: "Include only relevant details in the report." },
  { w: "restrict", pos: "v", vi: "hạn chế", ex: "The demo restricts players to two levels." },
  { w: "strategy", pos: "n", vi: "chiến lược", ex: "Each boss needs a different strategy." },
  { w: "sufficient", pos: "adj", vi: "đủ", ex: "The phone does not have sufficient memory." },
  { w: "alternative", pos: "n", vi: "lựa chọn thay thế", ex: "Object pooling is an alternative to creating new objects." },
  { w: "constant", pos: "adj", vi: "không đổi, liên tục", ex: "The character moves at a constant speed." },
  { w: "contribute", pos: "v", vi: "đóng góp", ex: "Good music contributes to the atmosphere." },
  { w: "demonstrate", pos: "v", vi: "chứng minh, trình bày", ex: "The trailer demonstrates the new mode." },
  { w: "emphasis", pos: "n", vi: "sự nhấn mạnh", ex: "The design puts emphasis on speed." },
  { w: "ensure", pos: "v", vi: "đảm bảo", ex: "Ensure the game runs on old devices." },
  { w: "illustrate", pos: "v", vi: "minh họa", ex: "The diagram illustrates the game loop." },
  { w: "outcome", pos: "n", vi: "kết quả", ex: "The outcome of the test was positive." },
  { w: "sequence", pos: "n", vi: "trình tự, chuỗi", ex: "Press the buttons in the correct sequence." },
  { w: "technique", pos: "n", vi: "kỹ thuật", ex: "Baking is a common lighting technique." }
];
