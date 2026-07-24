fx_version 'cerulean'
game 'gta5'

author 'noah'
description 'Loading Screen'
version '1.0.0'

loadscreen 'web/dist/index.html'
loadscreen_cursor 'yes'

files {
    'web/dist/index.html',
    'web/dist/**/*'
}

shared_scripts {
    'shared/*.lua'
}

client_scripts {
    'client/*.lua'
}

server_scripts {
    'server/*.lua'
}
