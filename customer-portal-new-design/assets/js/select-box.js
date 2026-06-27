document.querySelectorAll('.custom-select-wrapper').forEach(w => {

    const s = w.querySelector('.real-select'),
        t = w.querySelector('.select-trigger span'),
        list = w.querySelector('.options-list'),
        search = w.querySelector('.search-input'),
        dropdown = w.querySelector('.select-dropdown');

    // Initial placeholder state
    if (!s.value) {
        t.classList.add('is-placeholder');
        t.textContent = s.options[0].text;
    }

    // Build list
    list.innerHTML = [...s.options]
        .filter(o => o.value)
        .map(o => `<li data-v="${o.value}" class="${o.selected ? 'active' : ''}">${o.text}</li>`)
        .join('');

    if (s.value) {
        t.textContent = s.selectedOptions[0].text;
        t.classList.remove('is-placeholder');
    }

    // Toggle + auto position
    w.querySelector('.select-trigger').onclick = () => {
        w.classList.toggle('open');
        if (!w.classList.contains('open')) return;

        w.classList.remove('open-up');
        const r = w.getBoundingClientRect(),
            dh = dropdown.offsetHeight,
            spaceBelow = window.innerHeight - r.bottom,
            spaceAbove = r.top;

        if (spaceBelow < dh && spaceAbove > dh)
            w.classList.add('open-up');
    };

    // Select
    list.onclick = e => {
        if (e.target.tagName !== 'LI') return;

        s.value = e.target.dataset.v;
        t.textContent = e.target.textContent;

        // Remove placeholder class after selection
        t.classList.remove('is-placeholder');

        s.dispatchEvent(new Event('change'));
        w.classList.remove('open');

        list.querySelectorAll('li').forEach(li => li.classList.remove('active'));
        e.target.classList.add('active');
    };

    // Search + No Result
    if (search)
        search.oninput = () => {
            const v = search.value.toLowerCase();
            let visible = 0;

            list.querySelectorAll('li').forEach(li => {
                const match = li.textContent.toLowerCase().includes(v);
                li.style.display = match ? '' : 'none';
                if (match) visible++;
            });

            const old = list.querySelector('.no-result');
            if (old) old.remove();

            if (visible === 0) {
                list.insertAdjacentHTML(
                    'beforeend',
                    '<div class="no-result">No results found</div>'
                );
            }
        };

    // Outside click
    document.addEventListener('click', e => {
        if (!w.contains(e.target)) w.classList.remove('open');
    });

});