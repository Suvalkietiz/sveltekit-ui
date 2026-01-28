<script>
    let celsius = $state(0);
    let fahrenheit = $state(32);

    function convert(){

    }
    function FahrenheitToCelsius(){
        celsius = (fahrenheit - 32) * (5.0/9.0);
    }
    function CelsiusToFahrenheit(){
        fahrenheit = (celsius * (9.0/5.0) ) + 32;
    }


</script>

<div class="container">
    <form>
        <div class="row">
            <input bind:value={celsius} id="celsius" type="number" placeholder="Celsius" oninput={CelsiusToFahrenheit}>
            <label for="celsius">°C</label>
        </div>
        <hr class="rounded">
        <div class="row">
            <input bind:value={fahrenheit} id="fahrenheit" type="number" placeholder="Fahrenheit" oninput={FahrenheitToCelsius}>
            <label for="fahrenheit">°F</label>
        </div>
    </form>
</div>


<style>
   .container{
       min-height: 100vh;
       align-content: center;
       font-size: 2em;
       font-weight: 400;
   }
   form{
       display: grid;
       place-items: center;
   }
   input {
       width: 20em;
       height: 4em;
       box-sizing: border-box;
       padding: 0.5em;
       background: inherit;
       border: none;
       border-bottom: 2px solid black;
       font-style: italic;
       box-shadow: 3px 4px 2px #B0B0B0;

   }
   input:focus{
       outline: none;
       stroke: #C00000;
   }
   hr.rounded{
       /*border-top: 8px solid black;*/
       /*border-radius: 5px;*/
       width: 30%;
       height: 5px;
       background: #9e9e9e;
       background: linear-gradient(90deg, rgba(158, 158, 158, 1) 0%, rgba(183, 161, 161, 1) 25%, rgba(214, 129, 129, 1) 50%, rgba(183, 161, 161, 1) 75%, rgba(158, 158, 158, 1) 100%);
       border-radius: 8px;
       border: 0;
   }





   label{
       display: inline-block;
       min-width: 2em;

   }



</style>