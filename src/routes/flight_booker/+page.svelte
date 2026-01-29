<script>
    let types = [
        {
            id: 1,
            text: `Round trip`
        },
        {
            id: 2,
            text: `One way`
        }
    ]
    let selected = $state(1);
    let { data, form } = $props();



</script>


{#if data.flights.length > 0 && form?.success}
    <div class="overlay">
        <div class="popup">
            <p>your flights: {JSON.stringify(data.flights)}</p>
        </div>
    </div>
{/if}
<!--<p>{JSON.stringify(data.flights)}</p>-->
<div class="container">
    <form method="POST" action="?/create">
        <div class="error">
            {#if form?.error}
                {form.error}
            {/if}
        </div>
        <select bind:value={selected}>
            {#each types as type (type.id)}
                <option value={type.id}>
                    {type.text}
                </option>
            {/each}
        </select>
        <input name="from" type="date" max="01/01/4026">
        {#if selected === 1}
            <input name="to" type="date" max="01/01/4026">
        {/if}
        <button class="styling">Submit</button>
    </form>
</div>

<style>
    .overlay{
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .popup{
        max-width: 80%;
        background: white;
        border-radius: 32px;
        overflow: hidden;
        padding: 32px;
    }


    .error {
        color: red;
        font-weight: 600;
        font-size: 0.5em;
        margin-bottom: 20px;
    }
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

    button{
        text-align: center;
        text-decoration: none;
        font-size: 1em;
        font-weight: 600;
        cursor: pointer;
        margin-top: 20px;
    }
    button.styling{
        background: red;
        border: 2px solid #C00000;
        color: white;
        border-radius: 12px;
        height: 2em;
        width: 5em;
        transform-style: preserve-3d;
        transition: transform 150ms cubic-bezier(0, 0, 0.58, 1), background 150ms cubic-bezier(0, 0, 0.58, 1);
    }
    button.styling::before{
        position: absolute;
        content: '';
        width: 105%;
        height: 105%;
        top: 0;
        left: 5px;
        right: 0;
        bottom: 0;
        background: #E50B0B;
        border-radius: inherit;
        box-shadow: 1px 1px 1px #C00000;
        transform: translate3d(0, 0.25em, -1em);
        transition: transform 150ms cubic-bezier(0, 0, 0.58, 1), background 150ms cubic-bezier(0, 0, 0.58, 1);
    }
    button.styling:hover{
        transform: translate(0.05em, 0.1em);
    }
    button.styling:hover::before{
        transform: translate3d(-0.05em, .15em, -0.5em);
    }
    button.styling:active{
        transform: translate(0.2em, 0.2em);
        box-shadow: inset 2px 2px 2px #C00000;
    }
    button.styling:active::before {
        transform: translate3d(-0.15em, 0.05em, -0.1em);
    }
</style>