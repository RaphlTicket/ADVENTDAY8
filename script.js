const file = document.getElementById('file');
const audio = document.getElementById('audio');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

file.onchange = () => {
    if (!file.files.length) return;
    audio.src= URL.createObjectURL(file.files[0]);
};

