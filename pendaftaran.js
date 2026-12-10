
const GOOGLE_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbwRWF42TYJQh549uv_TFcTZnU6nZ-jA7bAMdGeJSfTNuyPBmDEC3qMLbWXBY-JELFzXrQ/exec';

const form = document.getElementById('form-pendaftaran');
const consent = document.getElementById('persetujuan');
const submitButton = document.getElementById('submit-button');

const fields = {
    nama: document.getElementById('nama'),
    email: document.getElementById('email'),
    telepon: document.getElementById('telepon'),
    status: document.getElementById('status'),
    kursus: document.getElementById('kursus'),
    level: document.getElementById('level')
};

const emailPattern =
    /^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char];
    });
}

function showError(name, message) {
    const field = fields[name];
    const error = document.getElementById(`${name}-error`);

    field.classList.toggle('invalid', Boolean(message));
    field.setAttribute('aria-invalid', message ? 'true' : 'false');

    if (error) error.textContent = message || '';
}

function validateField(name) {
    const value = fields[name].value.trim();
    let message = '';

    if (!value) {
        message = 'Bagian ini wajib diisi atau dipilih.';
    } else if (name === 'nama' && value.length < 3) {
        message = 'Nama lengkap minimal 3 karakter.';
    } else if (name === 'email' &&
        (!emailPattern.test(value) || value.length > 254)) {
        message = 'Format email tidak valid.';
    } else if (name === 'telepon') {
        const digits = value.replace(/\D/g, '');

        if (!/^[+]?[\d\s()-]+$/.test(value) ||
            digits.length < 8 || digits.length > 15) {
            message = 'Masukkan nomor HP yang valid (8-15 digit).';
        }
    }

    showError(name, message);
    return message === '';
}

function updateSubmitState() {
    submitButton.disabled = !consent.checked;

    const error = document.getElementById('persetujuan-error');
    if (error) error.textContent = '';
}

Object.keys(fields).forEach((name) => {
    const field = fields[name];

    field.addEventListener('blur', () => validateField(name));

    field.addEventListener('input', () => {
        if (field.classList.contains('invalid')) {
            validateField(name);
        }
    });

    field.addEventListener('change', () => {
        if (field.classList.contains('invalid')) {
            validateField(name);
        }
    });
});

consent.addEventListener('change', updateSubmitState);

function buatKode() {
    return 'NXA-' + Math.random().toString(36)
        .substring(2, 8).toUpperCase();
}

function simpanPendaftar(data) {
    const daftar = JSON.parse(
        localStorage.getItem('nexoraPendaftar') || '[]'
    );

    daftar.push(data);

    localStorage.setItem(
        'nexoraPendaftar',
        JSON.stringify(daftar)
    );
}

function tampilkanBerhasil(data) {
    const box = form.parentElement;

    box.innerHTML = `
        <div class="success-card">
            <div class="success-icon">✓</div>

            <p class="success-label">PENDAFTARAN BERHASIL</p>

            <h2>Pendaftaran Diterima!</h2>

            <p class="success-message">
                Terima kasih,
                <strong>${escapeHTML(data.nama)}</strong>!
                Permintaan pendaftaranmu sudah dikirim.
            </p>

            <div class="success-details">
                <div>
                    <span>Program Kursus</span>
                    <strong>${escapeHTML(data.kursus)}</strong>
                </div>

                <div>
                    <span>Level</span>
                    <strong>${escapeHTML(data.level)}</strong>
                </div>

                <div>
                    <span>Status Peserta</span>
                    <strong>${escapeHTML(data.status)}</strong>
                </div>
            </div>

            <p class="code-label">KODE PENDAFTARAN</p>

            <div class="registration-code">
                ${escapeHTML(data.kode)}
            </div>

            <p class="code-note">
                Simpan kode ini sebagai bukti pendaftaranmu.
            </p>

            <a href="index.html" class="back-home-button">
                Kembali ke Home
            </a>
        </div>
    `;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mengirim data ke Google Sheets
form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const results = Object.keys(fields).map(validateField);
    const consentError =
        document.getElementById('persetujuan-error');

    if (!consent.checked) {
        consentError.textContent =
            'Anda wajib menyetujui ketentuan pendaftaran.';
    }

    if (!results.every(Boolean) || !consent.checked) {
        const firstInvalid = form.querySelector('.invalid');

        if (firstInvalid) {
            firstInvalid.focus();
        } else if (!consent.checked) {
            consent.focus();
        }

        return;
    }

    const feedback = document.getElementById('form-feedback');
    const originalText = submitButton.textContent;

    const data = {
        kode: buatKode(),
        waktu: new Date().toISOString(),
        nama: fields.nama.value.trim(),
        email: fields.email.value.trim(),
        telepon: fields.telepon.value.trim(),
        status: fields.status.value,
        kursus: fields.kursus.value,
        level: fields.level.value,
        persetujuan: consent.checked
    };

    submitButton.disabled = true;
    submitButton.textContent = 'Mengirim pendaftaran...';

    if (feedback) feedback.textContent = '';

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(data)
        });

        // Simpan salinan lokal sebagai cadangan
        try {
            simpanPendaftar(data);
        } catch (storageError) {
            console.warn('Cadangan browser gagal disimpan.');
        }

        tampilkanBerhasil(data);

    } catch (error) {
        console.error('Pengiriman gagal:', error);

        if (feedback) {
            feedback.textContent =
                'Pengiriman gagal. Periksa koneksi internet dan coba lagi.';
        }

        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
});

// Kondisi awal
updateSubmitState();
