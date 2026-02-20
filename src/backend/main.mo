import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";

import MixinStorage "blob-storage/Mixin";


actor {
  include MixinStorage();

  type Watch = {
    id : Nat;
    name : Text;
    brand : Text;
    description : Text;
    price : Float;
    image : Storage.ExternalBlob;
  };

  let watches = Map.empty<Nat, Watch>();

  var nextIndex = 0;

  public shared ({ caller }) func addWatch(
    brand : Text,
    name : Text,
    description : Text,
    price : Float,
    image : Storage.ExternalBlob,
  ) : async () {
    let newWatch : Watch = {
      id = nextIndex;
      name;
      brand;
      description;
      price;
      image;
    };
    watches.add(nextIndex, newWatch);
    nextIndex += 1;
  };

  public query ({ caller }) func getWatchesByBrand(brand : Text) : async [Watch] {
    let filteredEntries = watches.values().filter(
      func(watch) { Text.equal(watch.brand, brand) }
    );
    filteredEntries.toArray();
  };

  public query ({ caller }) func getAllWatches() : async [Watch] {
    watches.values().toArray();
  };

  public query ({ caller }) func getWatch(id : Nat) : async Watch {
    switch (watches.get(id)) {
      case (null) { Runtime.trap("Watch not found!") };
      case (?watch) { watch };
    };
  };
};

