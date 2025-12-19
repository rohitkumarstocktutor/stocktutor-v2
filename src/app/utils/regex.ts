export const email_validate = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
export const phone_validate = /^[0-9]{10}$/

export const password_validate = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm
export const aadhaar_validate = /^[0-9]{12}$/gm

export const pan_validate = /^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$/