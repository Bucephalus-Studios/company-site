// Rune stones (the main menu in _includes/header.html).
//
// Each time the CultGame stone is woken (hovered or focused), its blood runs somewhere new:
// the drips are spread across the stone's lower edge, one to each equal stretch of it, at a
// random spot within that stretch so they never bunch up. Each gets a random length, width
// and start time, and now and then one or two stay dry. The defaults in style.css are used
// if this script doesn't run.
document.querySelectorAll(".runeDrips").forEach(function (drips)
{
    var stone = drips.closest(".runeStone");
    var drops = Array.prototype.slice.call(drips.children);

    function between(low, high)
    {
        return low + Math.random() * (high - low);
    }

    function reroll()
    {
        var stretch = 100 / drops.length;
        var dry = Math.floor(between(0, 2.4));   // 0, 1 or (rarely) 2 drips stay dry

        drops.forEach(function (drop, i)
        {
            drop.style.setProperty("--x", (stretch * (i + between(0.15, 0.85))).toFixed(1) + "%");
            drop.style.setProperty("--len", Math.round(between(5, 20)) + "px");
            drop.style.setProperty("--w", between(3, 6).toFixed(1) + "px");
            drop.style.setProperty("--delay", between(0, 0.7).toFixed(2) + "s");
            drop.style.display = "";
        });

        for (var n = 0; n < dry; n++)
        {
            drops[Math.floor(Math.random() * drops.length)].style.display = "none";
        }
    }

    stone.addEventListener("mouseenter", reroll);
    stone.addEventListener("focus", reroll);
});
