const { model } = require("mongoose");

const {PositionSchema} = require("../schemas/PositionSchima");

const PositionModel = new model("position", PositionSchema);

module.exports = {PositionModel};