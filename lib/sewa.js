const fs = require('fs')
const toMs = require('ms')
const { sleep } = require("./myfunc");


/**
 * Add Sewa group.
 * @param {String} gid 
 * @param {String} expired 
 * @param {Object} _dir 
 */
const PERMANENT_EXPIRE = 99999999999999 // tahun jauh di masa depan

const addSewaGroup = (gid, expired, _dir) => {
    if (expired === undefined || expired === '' || String(expired).toUpperCase() === 'PERMANENT') {
        expired = 'PERMANENT'
    }
    const isPermanent = String(expired).toUpperCase() === 'PERMANENT'
    const expiredAt = isPermanent ? PERMANENT_EXPIRE : (Date.now() + toMs(expired))
    const obj = { id: gid, expired: expiredAt, status: true }
    _dir.push(obj)
    fs.writeFileSync('./src/sewa.json', JSON.stringify(_dir, null, 2))
}

/**
 * Get sewa group position.
 * @param {String} gid 
 * @param {Object} _dir 
 * @returns {Number}
 */
const getSewaPosition = (gid, _dir) => {
    let position = null
    Object.keys(_dir).forEach((i) => {
        if (_dir[i].id === gid) {
            position = i
        }
    })
    if (position !== null) {
        return position
    }
}

/**
 * Get sewa group expire.
 * @param {String} gid 
 * @param {Object} _dir 
 * @returns {Number}
 */
const getSewaExpired = (gid, _dir) => {
    let position = null
    Object.keys(_dir).forEach((i) => {
        if (_dir[i].id === gid) {
            position = i
        }
    })
    if (position !== null) {
        return _dir[position].expired
    }
}

/**
 * Check group is sewa.
 * @param {String} userId 
 * @param {Object} _dir 
 * @returns {Boolean}
 */
const checkSewaGroup = (gid, _dir) => {
    let status = false
    Object.keys(_dir).forEach((i) => {
        if (_dir[i].id === gid) {
            status = true
        }
    })
    return status
}

/**
 * Constantly checking sewa.
 * @param {object} WAConnection
 * @param {Object} _dir 
 */
const expiredCheck = (conn, _dir) => {
    setInterval(() => {
        let position = null
        const now = Date.now()
        for (let i = 0; i < _dir.length; i++) {
            const exp = _dir[i].expired
            if (typeof exp === 'number' && now >= exp) {
                position = i
                break
            }
        }
        if (position !== null) {
            const gid = _dir[position].id
            console.log(`Sewa expired, bot keluar dari: ${gid}`)
            conn.sendMessage(gid, { text: `Masa sewa di grup ini telah habis, bot otomatis keluar!` })
                .catch(() => {})
            conn.groupLeave(gid)
                .then(() => {
                    _dir.splice(position, 1)
                    fs.writeFileSync('./src/sewa.json', JSON.stringify(_dir, null, 2))
                })
                .catch((err) => {
                    console.log('Gagal groupLeave saat sewa expired:', err?.message)
                    _dir.splice(position, 1)
                    fs.writeFileSync('./src/sewa.json', JSON.stringify(_dir, null, 2))
                })
        }
    }, 10000)
}

/**
 * Get all premium user ID.
 * @param {Object} _dir 
 * @returns {String[]}
 */
const getAllPremiumUser = (_dir) => {
    const array = []
    Object.keys(_dir).forEach((i) => {
        array.push(_dir[i].id)
    })
    return array
}

module.exports = {
    addSewaGroup,
    getSewaExpired,
    getSewaPosition,
    expiredCheck,
    checkSewaGroup,
    getAllPremiumUser
}