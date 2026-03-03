const fs = require('fs')
const toMs = require('ms')

/**
 * Add patner user.
 * @param {String} userId 
 * @param {String} expired 
 * @param {Object} _dir 
 */
const addPatnerUser = (userId, expired, _dir) => {
    if (expired === undefined) {
        expired = 'PERMANENT'
    } else {
        expired = expired
    }
    
    let expired_at = 'PERMANENT'
    
    if (expired === 'PERMANENT') {
        expired_at = 'PERMANENT'
    } else {
        expired_at = Date.now() + toMs(expired)
    }

    const obj = { id: userId, expired: expired_at }
    _dir.push(obj)
    fs.writeFileSync('./src/patner.json', JSON.stringify(_dir, null, 2))
}

/**
 * Get patner user position.
 * @param {String} userId 
 * @param {Object} _dir 
 * @returns {Number}
 */
const getPatnerPosition = (userId, _dir) => {
    let position = null
    Object.keys(_dir).forEach((i) => {
        if (_dir[i].id === userId) {
            position = i
        }
    })
    if (position !== null) {
        return position
    }
}

/**
 * Get patner user expire.
 * @param {String} userId 
 * @param {Object} _dir 
 * @returns {Number}
 */
const getPatnerExpired = (userId, _dir) => {
    let position = null
    Object.keys(_dir).forEach((i) => {
        if (_dir[i].id === userId) {
            position = i
        }
    })
    if (position !== null) {
        return _dir[position].expired
    }
}

/**
 * Check user is patner.
 * @param {String} userId 
 * @param {Object} _dir 
 * @returns {Boolean}
 */
const checkPatnerUser = (userId, _dir) => {
    let status = false
    Object.keys(_dir).forEach((i) => {
        if (_dir[i].id === userId) {
            status = true
        }
    })
    return status
}

/**
 * Constantly checking patner.
 * @param {Object} _dir 
 */
const expiredCheck = (conn, _dir) => {
    setInterval(() => {
        let position = null
        Object.keys(_dir).forEach((i) => {
            if (Date.now() >= _dir[i].expired) {
                position = i
            }
        })
        if (position !== null) {
            console.log(`Patner expired: ${_dir[position].id}`)
            let txt = `Patner Expired, Terimakasih Sudah Berlangganan Di Bot Sosmedbooster`
            conn.sendMessage(_dir[position].id, { text: txt })
            _dir.splice(position, 1)
            fs.writeFileSync('./src/patner.json', JSON.stringify(_dir, null, 2))
        }
    }, 1000)
}

/**
 * Get all patner user ID.
 * @param {Object} _dir 
 * @returns {String[]}
 */
const getAllPatnerUser = (_dir) => {
    const array = []
    Object.keys(_dir).forEach((i) => {
        array.push(_dir[i].id)
    })
    return array
}

module.exports = {
    addPatnerUser,
    getPatnerExpired,
    getPatnerPosition,
    expiredCheck,
    checkPatnerUser,
    getAllPatnerUser
}
