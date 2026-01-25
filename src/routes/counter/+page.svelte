<script>

    let counter = $state(0);
    function increment(){
        counter +=1;
        if(counter > 9999999)counter=0; // adjust
    }
    function decrement() {
        counter-=1;
        if(counter < -999999)counter=0; // adjust
    }
    function handleKeyPress(e){
        if(e.key==="ArrowLeft")increment();
        if(e.key==="ArrowRight")decrement()
    }


</script>
<svelte:window on:keydown={handleKeyPress}/>
<div class="vcontainer">
    <div class="hcontainer">
        <button class="styling" onclick={increment}>+</button>
        <div class="num">
            {counter}
        </div>
        <button class="styling" onclick={decrement}>-</button>
    </div>
</div>


<style>
    .vcontainer {
        margin: 0;
        min-height: 100vh;
        display: grid;
        align-items: center;
        justify-content: center;
    }

    .hcontainer {
        display: inline-flex;
        align-items: center;
        gap: 4em;
    }
    button{
        text-align: center;
        text-decoration: none;
        font-size: 4em;
        font-weight: 600;
        cursor: pointer;
    }
    button.styling{
        background: red;
        border: 2px solid #C00000;
        color: white;
        border-radius: 50%;
        height: 2em;
        width: 2em;
        transform-style: preserve-3d;
        transition: transform 150ms cubic-bezier(0, 0, 0.58, 1), background 150ms cubic-bezier(0, 0, 0.58, 1);

    }
    button.styling::before{
        position: absolute;
        content: '';
        width: 105%;
        height: 105%;
        top: -40px;
        left: 5px;
        right: 0;
        bottom: 0;
        background: #E50B0B;
        border-radius: inherit;
        box-shadow: 0 0 0 2px #C00000, 0 0 0 3px #E03704;
        transform: translate3d(0, 0.75em, -1em);
        transition: transform 150ms cubic-bezier(0, 0, 0.58, 1), box-shadow 150ms cubic-bezier(0, 0, 0.58, 1);
    }
    button.styling:hover{
        transform: translateY(0.1em);
    }
    button.styling:hover::before {
        transform: translate3d(0, 0.68em, -0.5em);
    }

    button.styling:active{
        box-shadow: inset 1px 0 8px #C00000;
        transform: translate(0.2em, 0.2em);


    }
    button.styling:active::before{
        transform: translate3d(-0.1em, 0.6em, -0.5em);
    }

    button:active{
        transition: 0.2s;
        background: red;
    }
    .num{
        font-size: 16em;
    }
</style>
