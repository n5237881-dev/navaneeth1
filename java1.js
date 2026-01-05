<!DOCTYPE html>
<html>
<head>
  <title>Random Color Generator</title>
</head>
<body style="text-align:center; padding:50px;">

  <h1>Click the button to change background color!</h1>
  <button onclick="changeColor()">Change Color</button>

  <script>
    function getRandomColor() {
      // Generate a random hex color
      const letters = '0123456789ABCDEF';
      let color = '#';
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    }

    function changeColor() {
      document.body.style.backgroundColor = getRandomColor();
    }
  </script>

</body>
</html>
