<script>
	import favicon from '$lib/assets/favicon.svg';
    import counterIcon from '$lib/assets/counter-2.svg';
    import temperatureIcon from '$lib/assets/temperature_converter.svg';
    import flightIcon from '$lib/assets/flight_booker.svg';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<div class="x">
    <nav class="container">
        <ul class="vnav">
            <li><a class="icon-link selected" href="/counter"><img src={counterIcon} alt="Counter"></a></li>
            <li><a class="icon-link" href="/temperature_converter"><img src={temperatureIcon} alt="Temperature converter"></a></li>
            <li><a class="icon-link" href="/flight_booker"><img src={flightIcon} alt="Flight booker"></a></li>
        </ul>
    </nav>
{@render children()}
</div>
<style>
    :global(html, body){
        margin: 0;
        min-height: 100%;
        background: #dadada;
    }
    nav.container{
        position:fixed;
        width: 60px;
        height: 90%;
        background-color:#cacaca;
        overflow: auto;
        margin: 12px;
        border-radius: 24px;
    }
    .vnav{
        list-style-type: none;
        margin: 0;
        padding: 0;
    }
    li {
        margin: 12px;
    }
    .icon-link{
        display: inline-block;
        line-height: 0;

        overflow: hidden;
    }

    .icon-link img{
        display: block;
        margin: auto;
        width: 36px;
        height: 36px;
        opacity: 0.5;
    }
    .icon-link img:hover,
    .icon-link.selected img{
        opacity: 1;
    }
    .icon-link.selected{
        border: 2px solid black;
        border-radius: 18px;
        opacity: 1;
        background: #dedede;
    }


</style>