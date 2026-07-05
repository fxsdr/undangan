<!DOCTYPE html>
<html lang="id">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width,initial-scale=1">

    <title>Wedding Invitation</title>

    @vite([
        'resources/css/style.css',
        'resources/css/animation.css',
        'resources/css/cover.css',
        'resources/css/hero.css',
        'resources/js/app.js'
    ])

</head>

<body>

<div id="app">

    @include('sections.cover')
    @include('sections.hero')

</div>

</body>

</html>