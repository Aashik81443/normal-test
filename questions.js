const questions = [
  // HTML Questions (1-12)
  {
    id: 1,
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Multi Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    id: 2,
    question: "Which HTML tag is used to define an internal style sheet?",
    options: ["<script>", "<style>", "<css>", "<link>"],
    answer: "<style>"
  },
  {
    id: 3,
    question: "Who is making the Web standards?",
    options: ["Mozilla", "Microsoft", "The World Wide Web Consortium", "Google"],
    answer: "The World Wide Web Consortium"
  },
  {
    id: 4,
    question: "Choose the correct HTML element for the largest heading:",
    options: ["<heading>", "<h6>", "<h1>", "<head>"],
    answer: "<h1>"
  },
  {
    id: 5,
    question: "What is the correct HTML element for inserting a line break?",
    options: ["<br>", "<lb>", "<break>", "<newline>"],
    answer: "<br>"
  },
  {
    id: 6,
    question: "Which character is used to indicate an end tag?",
    options: ["<", "/", "*", "^"],
    answer: "/"
  },
  {
    id: 7,
    question: "How can you make a numbered list?",
    options: ["<ol>", "<ul>", "<dl>", "<list>"],
    answer: "<ol>"
  },
  {
    id: 8,
    question: "What is the correct HTML for making a checkbox?",
    options: ["<input type='check'>", "<check>", "<checkbox>", "<input type='checkbox'>"],
    answer: "<input type='checkbox'>"
  },
  {
    id: 9,
    question: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
    options: ["title", "alt", "src", "longdesc"],
    answer: "alt"
  },
  {
    id: 10,
    question: "Which HTML element is used to specify a footer for a document or section?",
    options: ["<footer>", "<bottom>", "<section>", "<foot>"],
    answer: "<footer>"
  },
  {
    id: 11,
    question: "In HTML, which attribute is used to specify that an input field must be filled out?",
    options: ["validate", "placeholder", "required", "formvalidate"],
    answer: "required"
  },
  {
    id: 12,
    question: "Which HTML element defines navigation links?",
    options: ["<nav>", "<navigate>", "<navigation>", "<link>"],
    answer: "<nav>"
  },

  // CSS Questions (13-24)
  {
    id: 13,
    question: "What does CSS stand for?",
    options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
    answer: "Cascading Style Sheets"
  },
  {
    id: 14,
    question: "Which HTML attribute is used to define inline styles?",
    options: ["font", "styles", "class", "style"],
    answer: "style"
  },
  {
    id: 15,
    question: "Which is the correct CSS syntax?",
    options: ["body:color=black;", "{body;color:black;}", "body {color: black;}", "body = color: black;"],
    answer: "body {color: black;}"
  },
  {
    id: 16,
    question: "How do you insert a comment in a CSS file?",
    options: ["// this is a comment", "/* this is a comment */", "' this is a comment", "<!-- this is a comment -->"],
    answer: "/* this is a comment */"
  },
  {
    id: 17,
    question: "Which property is used to change the background color?",
    options: ["color", "bgcolor", "background-color", "bg-color"],
    answer: "background-color"
  },
  {
    id: 18,
    question: "How do you add a background color for all <h1> elements?",
    options: ["all.h1 {background-color:#FFFFFF;}", "h1.all {background-color:#FFFFFF;}", "h1 {background-color:#FFFFFF;}", "h1 {bgcolor:#FFFFFF;}"],
    answer: "h1 {background-color:#FFFFFF;}"
  },
  {
    id: 19,
    question: "Which CSS property is used to change the text color of an element?",
    options: ["text-color", "fgcolor", "color", "font-color"],
    answer: "color"
  },
  {
    id: 20,
    question: "Which CSS property controls the text size?",
    options: ["font-style", "text-style", "text-size", "font-size"],
    answer: "font-size"
  },
  {
    id: 21,
    question: "How do you select an element with id 'demo'?",
    options: ["#demo", ".demo", "demo", "*demo"],
    answer: "#demo"
  },
  {
    id: 22,
    question: "How do you select elements with class name 'test'?",
    options: ["#test", ".test", "test", "*test"],
    answer: ".test"
  },
  {
    id: 23,
    question: "What is the default value of the position property?",
    options: ["relative", "fixed", "absolute", "static"],
    answer: "static"
  },
  {
    id: 24,
    question: "Which property is used to change the font of an element?",
    options: ["font-family", "font-style", "font-weight", "font-text"],
    answer: "font-family"
  },

  // WordPress Questions (25-35)
  {
    id: 25,
    question: "What is WordPress?",
    options: ["A programming language", "A content management system (CMS)", "A hosting provider", "A database"],
    answer: "A content management system (CMS)"
  },
  {
    id: 26,
    question: "Which database does WordPress use by default?",
    options: ["PostgreSQL", "MongoDB", "MySQL", "Oracle"],
    answer: "MySQL"
  },
  {
    id: 27,
    question: "What is the default table prefix for WordPress databases?",
    options: ["wp_", "wordpress_", "db_", "table_"],
    answer: "wp_"
  },
  {
    id: 28,
    question: "Which file is required in a WordPress theme to define theme metadata?",
    options: ["index.php", "functions.php", "style.css", "header.php"],
    answer: "style.css"
  },
  {
    id: 29,
    question: "What is the name of the main configuration file in WordPress?",
    options: ["wp-settings.php", "wp-config.php", "config.php", "settings.php"],
    answer: "wp-config.php"
  },
  {
    id: 30,
    question: "Which function is used to display the title of a post in WordPress?",
    options: ["get_title()", "the_title()", "show_title()", "print_title()"],
    answer: "the_title()"
  },
  {
    id: 31,
    question: "Which hook is used to enqueue scripts and styles in WordPress?",
    options: ["wp_head", "wp_enqueue_scripts", "admin_init", "init"],
    answer: "wp_enqueue_scripts"
  },
  {
    id: 32,
    question: "What is a 'Plugin' in WordPress?",
    options: ["A theme template", "A software add-on that extends functionality", "A database table", "A user role"],
    answer: "A software add-on that extends functionality"
  },
  {
    id: 33,
    question: "Which user role has the highest privileges in a single-site WordPress installation?",
    options: ["Editor", "Author", "Administrator", "Subscriber"],
    answer: "Administrator"
  },
  {
    id: 34,
    question: "Where are WordPress themes stored?",
    options: ["wp-content/plugins", "wp-content/themes", "wp-includes/themes", "wp-admin/themes"],
    answer: "wp-content/themes"
  },
  {
    id: 35,
    question: "Which function is used to create a custom navigation menu?",
    options: ["wp_nav_menu()", "create_menu()", "add_menu()", "register_nav_menu()"],
    answer: "wp_nav_menu()"
  }
];
