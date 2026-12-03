<div id="contact-popup" class="contact-popup" aria-hidden="true">
    <div class="contact-popup__backdrop" data-contact-popup-close></div>
    <section class="contact-popup__dialog" role="dialog" aria-modal="true" aria-labelledby="contact-popup-title">
        <button type="button" class="contact-popup__close" data-contact-popup-close aria-label="Close contact form">×</button>
        <p class="contact-popup__eyebrow">Integrity Auto Salon</p>
        <h2 id="contact-popup-title">Request a quote<span>.</span></h2>
        <p class="contact-popup__intro">Share a few details and we’ll discuss the right service for your vehicle.</p>
        <form id="contact-popup-form" class="contact-popup__form">
            <div class="contact-popup__grid">
                <label>First name <span>*</span><input id="contact-popup-first-name" name="firstName" type="text" autocomplete="given-name" required></label>
                <label>Last name <span>*</span><input name="lastName" type="text" autocomplete="family-name" required></label>
                <label>Email <span>*</span><input name="email" type="email" autocomplete="email" required></label>
                <label>Phone <span>*</span><input name="phone" type="tel" autocomplete="tel" required></label>
            </div>
            <fieldset class="contact-popup__services">
                <legend>Services <span>*</span></legend>
                <div>
                    <?php foreach (['Ceramic Coating', 'Paint Correction', 'Interior Detailing', 'Exterior Detailing', 'Window Tint', 'Marine Detail'] as $service): ?>
                        <button type="button" data-service-option aria-pressed="false"><?= e($service) ?></button>
                    <?php endforeach ?>
                </div>
            </fieldset>
            <div class="contact-popup__grid contact-popup__grid--vehicle">
                <label>Year<input name="year" type="text" inputmode="numeric"></label>
                <label>Make<input name="make" type="text"></label>
                <label>Model<input name="model" type="text"></label>
            </div>
            <label class="contact-popup__details">Tell us about your vehicle<textarea name="details" rows="4" placeholder="Vehicle, condition, and the service you’re considering"></textarea></label>
            <p class="contact-popup__status" aria-live="polite"></p>
            <button type="submit" class="contact-popup__submit">Send request <span aria-hidden="true">→</span></button>
        </form>
    </section>
</div>
