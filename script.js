
const filterButtons = Array.from(document.querySelectorAll('.filter-button button'));
const cards = Array.from(document.querySelectorAll('.restaurant-card'));
let activeCuisine = 'all';

function showModal(html) {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.background = 'rgba(0,0,0,0.5)';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';
    overlay.style.zIndex = 9999;
    overlay.innerHTML = `\
    <div style="background:#fff;padding:18px;border-radius:10px;max-width:92%;width:440px;box-shadow:0 10px 30px rgba(0,0,0,0.3);">\
    ${html}\
    <div style="text-align:right;margin-top:12px">\
        <button id="close-modal" style="padding:8px 12px;border-radius:6px;cursor:pointer">Close</button>\
    </div>\
    </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (ev) => { if (ev.target === overlay || ev.target.id === 'close-modal') overlay.remove(); });
}

cards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('.card-title').textContent;
        const cuisine = card.querySelector('.cuisine').textContent;
        const rating = card.querySelector('.rating').textContent;
        const price = card.querySelector('.price').textContent;
        const time = card.querySelector('.time').textContent;
        const img = card.querySelector('.card-image img').src;
        const html = `
            <div style="display:flex;gap:12px">
                <img src="${img}" style="width:110px;height:80px;object-fit:cover;border-radius:8px"/>
                <div>
                <h3 style="margin:0 0 8px">${title}</h3>
                <p style="margin:0 0 6px;color:#444">${cuisine}</p>
                <p style="margin:0 0 6px;color:#222;font-weight:600">${rating} • ${price}</p>
                <p style="margin:0;color:#666">${time}</p>
                </div>
            </div>`;
        showModal(html);
    });
});

