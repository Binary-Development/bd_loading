SetConvarReplicated('sv_showBusySpinnerOnLoadingScreen', 'false')

AddEventHandler('playerConnecting', function(_, _, deferrals)
    local playerSource = source

    local handoverData = {
        name = GetPlayerName(playerSource),
        logo = config.logo,
        store = config.store,
        discord = config.discord,
        description = config.description,
        color = config.color,
        musicTracks = config.music or {},
    }

    if config.music and #config.music > 0 then
        handoverData.musicIndex = math.random(1, #config.music) - 1
    end

    if config.background and config.background.link then
        handoverData.background = config.background.link

        if config.background.type then
            handoverData.backgroundType = config.background.type
        end
    end

    deferrals.handover(handoverData)
end)
