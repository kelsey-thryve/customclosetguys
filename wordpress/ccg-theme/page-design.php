<?php
/* Generated from design.html by tools/build-wp-theme.py. Edit the static page, then re-run the script. */
get_header(); ?>


<section class="page-head mist" style="background:var(--mist)">
  <div class="wrap">
    <p class="eyebrow">The design studio</p>
    <h1>See it in your room before anything is built</h1>
    <p class="lede">Upload a photo, tick the features you need and get a realistic render of the finished space. Ask for changes in plain words, then book a free design consultation with us. It handles most closets and garages. If your room is an unusual shape, we will design it with you at a free in-home meeting instead.</p>
  </div>
</section>

<section class="section" id="designer">
  <div class="wrap" data-designer>

    <div class="steps-pills" data-pills data-space>
      <span class="lbl">Which space?</span>
      <button type="button" class="pill on" data-value="closet">Closet, walk-in or mudroom</button>
      <button type="button" class="pill" data-value="garage">Garage</button>
    </div>
    <div class="steps-pills"><span class="lbl">Preview steps</span><span class="pill on">1. Photo and brief</span><span class="pill">2. Render and refine</span><span class="pill">3. Your details</span><span class="pill">4. Sent</span></div>
    <div class="studio">
      <div>
        <p class="kicker">Step one</p>
        <h3>Show us the space</h3>
        <label class="upload">
          <img src="<?php echo ccg_asset( 'img/work/walkin-chandelier.jpg' ); ?>" alt="Sample photo: walk-in closet with a chandelier" loading="lazy">
          <span class="tag">Sample photo</span>
          <span class="cta">Tap to upload a photo</span>
          <input type="file" accept="image/*" aria-label="Upload a photo of your space">
        </label>
        <p class="hint">Upload a photo of your wall, alcove or closet. For a walk-in, add up to 5 photos from different angles.</p>
      </div>
      <div>
        <p class="kicker">Step two</p>
        <h3>Tell us what you need</h3>
        <div data-for-space="closet">
          <p style="font-size:14px">Add the essentials. Tap any that apply:</p>
          <div class="chips" data-chips>
          <button type="button" class="chip on" aria-pressed="true">Full-height hanging rails</button>
          <button type="button" class="chip on" aria-pressed="true">Bank of soft-close drawers</button>
          <button type="button" class="chip" aria-pressed="false">Open cube shelves</button>
          <button type="button" class="chip on" aria-pressed="true">Dedicated shoe racks</button>
          <button type="button" class="chip on" aria-pressed="true">Integrated LED lighting</button>
          <button type="button" class="chip" aria-pressed="false">Full-length mirror</button>
          </div>
          <label for="st-notes">Anything else? Dimensions, style, finish...</label>
          <textarea id="st-notes">Mostly hanging with 4 drawers and a shoe rack at the base. Finish: white with matte black rods.</textarea>
        </div>
        <div data-for-space="garage" hidden>
          <p style="font-size:14px">Add the essentials. Tap any that apply:</p>
          <div class="chips" data-chips>
          <button type="button" class="chip on" aria-pressed="true">Slatwall</button>
          <button type="button" class="chip on" aria-pressed="true">Base and wall cabinets</button>
          <button type="button" class="chip" aria-pressed="false">Workbench</button>
          <button type="button" class="chip on" aria-pressed="true">Epoxy floor</button>
          <button type="button" class="chip" aria-pressed="false">Fridge space</button>
          <button type="button" class="chip" aria-pressed="false">Gun safe space</button>
          <button type="button" class="chip" aria-pressed="false">Overhead storage</button>
          <button type="button" class="chip" aria-pressed="false">Tool wall</button>
          <button type="button" class="chip" aria-pressed="false">Poker or game table</button>
          </div>
          <label for="st-garage-notes">Colors, sizes, what you store...</label>
          <textarea id="st-garage-notes">Slatwall down one side with cabinets under, gray epoxy floor, space for a second fridge.</textarea>
        </div>
        <a class="btn gold block" style="margin-top:16px" href="#designer">Generate my design</a>
      </div>
    </div>
    <p class="note">Concept preview of the real designer, with a sample photo. On the live site the working AI designer loads in this panel: visitors upload their own photo and get a photorealistic render.</p>

  </div>
</section>

<section class="section mist" id="sizes">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">Built to fit your space</p>
      <h2 style="margin-top:14px">Variable depths to maximize space and function</h2>
      <p class="lede" style="margin-top:16px">The designer starts from our standard build depths, so what you see is close to what we install. Every depth can be customized to fit your room and the things you store, and final sizes are confirmed when we measure up.</p>
    </div>
    <div style="overflow-x:auto">
      <table class="spec-table">
        <thead><tr><th>Component</th><th>Standard depth</th></tr></thead>
        <tbody>
          <tr><td>Hanging sections</td><td>16 in</td></tr>
          <tr><td>Dressers and drawer banks</td><td>22 in</td></tr>
          <tr><td>Shelving</td><td>12 or 16 in</td></tr>
          <tr><td>Custom depths</td><td>To fit your space</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section" id="garage">
  <div class="wrap two-col">
    <img src="<?php echo ccg_asset( 'img/garage-real.jpg' ); ?>" alt="Finished garage with full-height cabinets, gun safe and epoxy floor" style="aspect-ratio:4/3;width:100%;object-fit:cover" loading="lazy">
    <div>
      <p class="eyebrow">Garage spaces</p>
      <h2 style="margin-top:14px">A garage that welcomes you home</h2>
      <p class="lede" style="margin-top:16px">Choose Garage in the designer and pick from the options we install:</p>
      <ul class="ticks">
        <li>ProSlat slatwall in eight colors, with hooks and baskets for tools and gear</li>
        <li>Base and wall cabinets in eight finished colors, from Polar White to Nautical Blue and Sage</li>
        <li>Epoxy floors in a range of colors (each batch is hand mixed, so shades vary slightly)</li>
        <li>Space planned for a second fridge, a gun safe or even a poker table</li>
      </ul>
    </div>
  </div>
</section>

<section class="section mist" id="tricky-rooms">
  <div class="wrap two-col">
    <img src="<?php echo ccg_asset( 'img/work/walkin-sloped-ceiling.jpg' ); ?>" alt="Closet built under a sloped ceiling with shoe shelves, a drawer bank and hanging" loading="lazy" class="tall">
    <div>
      <p class="eyebrow">Unusual spaces</p>
      <h2 style="margin-top:14px">L-shaped or tricky room?</h2>
      <p class="lede" style="margin-top:16px">Sloped ceilings, corners and odd angles need a tape measure and a conversation. Book a free in-home design meeting and we will plan it with you.</p>
      <p style="margin-top:24px"><a class="btn gold" href="<?php echo ccg_url( 'contact' ); ?>">Book an in-home consultation</a></p>
    </div>
  </div>
</section>
<?php get_footer();
