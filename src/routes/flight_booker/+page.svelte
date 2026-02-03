<script>
    import { goto } from '$app/navigation';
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

    function timeConverter(UNIX_timestamp){
        if(UNIX_timestamp === null || isNaN(UNIX_timestamp)){
            return null;
        }
        return new Date(UNIX_timestamp);
    }

    function getFlightStatus(from, to){
        const midnight = new Date().setHours(2, 0, 0, 0); // Caution. if you in different time zone = bug
        console.log("from = " + from + " date now = " + Date.now() + " to = " + to + " midnight = " + midnight);
        if(from > midnight && (to > midnight || (isNaN(to) || to === null)) ){
            return `scheduled`;
        } else if(from <= midnight && (to >= midnight || (isNaN(to) || to === null)) ){
            return `in-progress`
        } else if(from < midnight && (to < midnight || (isNaN(to) || to === null)) ){
            return `completed`
        } else {
            return `undefined`;
        }
    }

</script>


{#if data.flights.length > 0 && form?.success}
    <div class="overlay">
        <div class="popup">
            <h1>Success! Your flight is added to the list</h1>
            <table>
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Departure</th>
                        <th>Return</th>
                    </tr>
                </thead>
                <tbody>
                {#each data.flights as flight}
                    <tr class="{getFlightStatus(flight.from, flight.to)}">
                        <td>
                            {#if flight.to === null || isNaN(flight.to) }
                                One way
                            {:else}
                                Round trip
                            {/if}
                        </td>
                        <td>
                            {timeConverter(flight.from)}
                        </td>
                        <td>
                            {timeConverter(flight.to)}
                        </td>
                    </tr>
                {/each}
                </tbody>
            </table>
            <div class="legend">
                Legend:
                <div class="completed">completed</div>
                <div class="in-progress">in-progress</div>
                <div class="scheduled">coming soon</div>
            </div>
            <button style="display: block" onclick={() => goto('/flight_booker')}>Close</button>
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
        {#if !(data.flights.length > 0 && form?.success)}
            <button class="styling">Submit</button>
        {/if}
    </form>
</div>

<style>
    .legend{
        display: flex;
        gap: 12px;
    }

    .overlay{
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        transform: translateZ(0);
        transform-style: flat;
        overflow-y: auto;
        padding-top: 40px;
    }
    .popup{
        background: white;
        border-radius: 32px;
        padding: 32px;
    }
    .completed{
        color: green;
    }
    .scheduled{
        color: red;
    }
    .in-progress{
        color: orange;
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