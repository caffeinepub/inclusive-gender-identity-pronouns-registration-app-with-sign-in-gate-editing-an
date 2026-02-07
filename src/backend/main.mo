import Time "mo:core/Time";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Gender State
  public type GenderInformation = {
    genderLabel : Text;
    pronouns : Text;
    updatedAt : Time.Time;
    createdAt : Time.Time;
  };

  // Gender Storage
  let genderInformation = Map.empty<Principal, GenderInformation>();

  public shared ({ caller }) func registerGenderInformation(genderLabel : Text, pronouns : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can register gender information");
    };
    let timestamp = Time.now();

    switch (genderInformation.get(caller)) {
      case (null) {
        genderInformation.add(
          caller,
          {
            genderLabel;
            pronouns;
            updatedAt = timestamp;
            createdAt = timestamp;
          },
        );
      };
      case (?existing) {
        genderInformation.add(
          caller,
          {
            genderLabel;
            pronouns;
            updatedAt = timestamp;
            createdAt = existing.createdAt;
          },
        );
      };
    };
  };

  public query ({ caller }) func getGenderLabel(user : Principal) : async Text {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own gender information");
    };
    switch (genderInformation.get(user)) {
      case (null) { Runtime.trap("Gender information does not exist. Please register your gender.") };
      case (?(genderInformation)) { genderInformation.genderLabel };
    };
  };

  public query ({ caller }) func getPronouns(user : Principal) : async Text {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own gender information");
    };
    switch (genderInformation.get(user)) {
      case (null) { Runtime.trap("Gender information does not exist. Please register your gender.") };
      case (?(genderInformation)) { genderInformation.pronouns };
    };
  };

  public query ({ caller }) func getGenderRegistrationTimestamp(user : Principal) : async Time.Time {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own gender information");
    };
    switch (genderInformation.get(user)) {
      case (null) { Runtime.trap("Gender information does not exist. Please register your gender.") };
      case (?(genderInformation)) { genderInformation.createdAt };
    };
  };

  public query ({ caller }) func getGenderInformation(user : Principal) : async GenderInformation {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own gender information");
    };
    switch (genderInformation.get(user)) {
      case (null) { Runtime.trap("Gender information does not exist. Please register your gender.") };
      case (?(genderInformation)) { genderInformation };
    };
  };

  public query ({ caller }) func getAllGenderLabels() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view aggregate statistics");
    };
    let genderArray = genderInformation.values().toArray();
    genderArray.map(func(gender) { gender.genderLabel });
  };

  public query ({ caller }) func getTotalRegisteredUsers() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view aggregate statistics");
    };
    genderInformation.size();
  };

  public query ({ caller }) func getGenderLabelCounts() : async [(Text, Nat)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view aggregate statistics");
    };
    let counts = Map.empty<Text, Nat>();
    for (genderInfo in genderInformation.values()) {
      let currentCount = switch (counts.get(genderInfo.genderLabel)) {
        case (null) { 0 };
        case (?count) { count };
      };
      counts.add(genderInfo.genderLabel, currentCount + 1);
    };
    counts.entries().toArray();
  };
};
