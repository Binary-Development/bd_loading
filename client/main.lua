local function waitForFullyLoaded()
    while not NetworkIsSessionStarted() do
        Wait(100)
    end

    local playerId = PlayerId()

    while not NetworkIsPlayerActive(playerId) do
        Wait(100)
    end

    while IsPlayerSwitchInProgress() do
        Wait(100)
    end

    local ped = PlayerPedId()

    while not DoesEntityExist(ped) do
        Wait(100)
        ped = PlayerPedId()
    end

    while not HasCollisionLoadedAroundEntity(ped) do
        Wait(100)
    end

    while not IsPlayerControlOn(playerId) do
        Wait(100)
    end

    while IsNewLoadSceneActive() do
        Wait(100)
    end

    if not IsScreenFadedIn() then
        local fadeTimeout = GetGameTimer() + 10000

        while not IsScreenFadedIn() and GetGameTimer() < fadeTimeout do
            Wait(100)
        end
    end
end

CreateThread(function()
    local startedAt = GetGameTimer()
    local minimumMs = config.loading and config.loading.minimumMs or 8000
    local shutdownDelayMs = config.loading and config.loading.shutdownDelayMs or 3000

    waitForFullyLoaded()

    local elapsed = GetGameTimer() - startedAt
    if elapsed < minimumMs then
        Wait(minimumMs - elapsed)
    end

    Wait(shutdownDelayMs)
    ShutdownLoadingScreen()
end)
