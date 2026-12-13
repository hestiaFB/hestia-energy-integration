"""Issue 60: a child device (Home Assistant 2026.12) has no maker nor model of its own; they are its parent's.
Asking a child for them logs a warning (and stops working in 2027.9), so reader._maker_model never does."""
from pathlib import Path
from types import SimpleNamespace
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from custom_components.hestia_energy.reader import _maker_model  # noqa: E402


class Child:
    """Like ChildDeviceEntry: a parent, and a warning for any DeviceEntry-only attribute."""

    def __init__(self, parent_device_id):
        self.parent_device_id = parent_device_id
        self.asked = []

    def __getattr__(self, name):
        self.asked.append(name)
        return None


class Registry:
    def __init__(self, *devices):
        self.devices = {d.id: d for d in devices}

    def async_get(self, device_id):
        return self.devices.get(device_id)


class MakerModel(unittest.TestCase):
    def test_a_device_gives_its_own(self):
        device = SimpleNamespace(id="a", manufacturer="LiXee", model="ZLinky")
        self.assertEqual(_maker_model(Registry(device), device), ("LiXee", "ZLinky"))

    def test_a_child_gives_its_parents_and_is_never_asked(self):
        parent = SimpleNamespace(id="p", manufacturer="Comwatt", model="Gateway")
        child = Child("p")
        self.assertEqual(_maker_model(Registry(parent), child), ("Comwatt", "Gateway"))
        self.assertEqual(child.asked, [])

    def test_a_child_whose_parent_is_gone(self):
        child = Child("gone")
        self.assertEqual(_maker_model(Registry(), child), (None, None))
        self.assertEqual(child.asked, [])

    def test_no_device(self):
        self.assertEqual(_maker_model(Registry(), None), (None, None))


if __name__ == "__main__":
    unittest.main()
