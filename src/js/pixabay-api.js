import axios from "axios";

export const pixabay = axios.create({
    baseURL: 'https://pixabay.com/api/',
    params: {
        key: '53545737-19e7b42de62d4244a4b01f9cf',
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
    }
})

export function getImagesByQuery(query) {
    return pixabay
        .get('', { params: { q: query } })
        .then(res => res.data)
}