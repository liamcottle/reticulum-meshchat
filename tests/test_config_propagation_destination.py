"""get_config_dict works when the local propagation node is disabled."""
from types import SimpleNamespace
from unittest.mock import MagicMock

import meshchat


def make_app(propagation_destination):
    config = MagicMock()
    config.display_name.get.return_value = "tester"
    app = SimpleNamespace(
        config=config,
        identity=SimpleNamespace(hexhash="identity"),
        local_lxmf_destination=SimpleNamespace(hexhash="lxmf"),
        audio_call_manager=SimpleNamespace(
            audio_call_receiver=SimpleNamespace(destination=SimpleNamespace(hexhash="audio"))
        ),
        reticulum=MagicMock(),
        message_router=SimpleNamespace(propagation_destination=propagation_destination),
    )
    return app


def test_config_without_local_propagation_node():
    app = make_app(None)
    config = meshchat.ReticulumMeshChat.get_config_dict(app)
    assert config["lxmf_local_propagation_node_address_hash"] is None
    assert config["display_name"] == "tester"


def test_config_with_local_propagation_node():
    app = make_app(SimpleNamespace(hexhash="propagation"))
    config = meshchat.ReticulumMeshChat.get_config_dict(app)
    assert config["lxmf_local_propagation_node_address_hash"] == "propagation"
