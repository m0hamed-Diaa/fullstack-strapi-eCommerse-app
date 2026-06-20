module.exports = ({ env }) => ({
    // ...
    upload: {
        config: {
            provider: 'cloudinary',
            providerOptions: {
                cloud_name: env('CLOUDINARY_NAME'),
                api_key: env('CLOUDINARY_KEY'),
                api_secret: env('CLOUDINARY_SECRET'),
            },
            actionOptions: {
                upload: {},
                delete: {},
            },
        },
    },
    // ...
    email: {
        config: {
            provider: "@strapi/provider-email-nodemailer",

            providerOptions: {
                host: env("SMTP_HOST"),
                port: env.int("SMTP_PORT"),

                secure: false,

                auth: {
                    user: env("SMTP_USER"),
                    pass: env("SMTP_PASS"),
                },
            },

            settings: {
                defaultFrom: env("SMTP_USER"),
                defaultReplyTo: env("SMTP_USER"),
            },
        },
    },
});