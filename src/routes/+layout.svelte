<script>
    import { page } from '$app/stores'
	import favicon from '$lib/assets/favicon.svg';
    import counterIcon from '$lib/assets/counter-2.svg';
    import temperatureIcon from '$lib/assets/temperature_converter.svg';
    import flightIcon from '$lib/assets/flight_booker.svg';
    import bucketIcon from '$lib/assets/bucket.svg';
    import documentIcon from '$lib/assets/document.svg';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
    <nav class="container">
        <ul class="vnav">
            <li><a class="icon-link" class:selected={$page.url.pathname === '/counter'} href="/counter"><img src={counterIcon} alt="Counter"></a></li>
            <li><a class="icon-link" class:selected={$page.url.pathname === '/temperature_converter'} href="/temperature_converter"><img src={temperatureIcon} alt="Temperature converter"></a></li>
            <li><a class="icon-link" class:selected={$page.url.pathname === '/flight_booker'} href="/flight_booker"><img src={flightIcon} alt="Flight booker"></a></li>
            <li><a class="icon-link" class:selected={$page.url.pathname === '/crud'} href="/crud"><img src={documentIcon} alt="Crud functions"></a></li>
            <li><a class="icon-link" class:selected={$page.url.pathname === '/canvas'} href="/canvas"><img src={bucketIcon} alt="Canvas function"></a></li>
        </ul>
    </nav>
<div class="content">
    {@render children?.()}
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
        padding: 2px;
    }
    .icon-link img:hover,
    .icon-link.selected img{
        opacity: 1;
    }
    .icon-link.selected{
        border: 1px solid #f0f0f0;
        border-radius: 18px;
        opacity: 1;
        background: #f0f0f0;
    }

    .content{
        margin-left: 130px;
        padding: 1px 16px;
    }


</style>