
import { world, system } from "@minecraft/server";

const equipmentSlots = ["Head", "Chest", "Legs", "Feet"];

const previousEquipment = new Map();

system.runInterval(() => {
    for (const player of world.getAllPlayers()) {
        try {
            const equipment = player.getComponent("minecraft:equippable");

            if (!equipment) continue;

            const current = equipmentSlots.map(slot => {
                const item = equipment.getEquipment(slot);
                return item ? item.typeId : "empty";
            });

            const old = previousEquipment.get(player.id);

            if (old) {
                for (let i = 0; i < current.length; i++) {
                    if (current[i] !== old[i] &&
                        current[i] !== "empty") {
                        player.sendMessage("§aArmor equipped!");
                    }
                }
            }

            previousEquipment.set(player.id, current);
        } catch (error) {
            // Ignore temporary equipment errors
        }
    }
}, 2);
