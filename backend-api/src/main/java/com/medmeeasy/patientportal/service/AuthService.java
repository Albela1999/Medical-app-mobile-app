// import com.medmeeasy.patientportal.dto.JwtAuthenticationResponse;
// import com.medmeeasy.patientportal.dto.LoginRequest;
// import com.medmeeasy.patientportal.model.entity.Patient;
// import com.medmeeasy.patientportal.model.entity.PatientCredential;
// import com.medmeeasy.patientportal.repository.PatientCredentialRepository;
// import com.medmeeasy.patientportal.repository.PatientRepository;
// import com.medmeeasy.patientportal.security.JwtTokenProvider;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.authentication.AuthenticationManager;
// import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
// import org.springframework.security.core.Authentication;
// import org.springframework.security.core.context.SecurityContextHolder;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// @Service
// public class AuthService {

//     @Autowired
//     private AuthenticationManager authenticationManager;

//     @Autowired
//     private JwtTokenProvider tokenProvider;

//     @Autowired
//     private PatientCredentialRepository credentialRepository;

//     @Autowired
//     private PatientRepository patientRepository;

//     @Autowired
//     private PasswordEncoder passwordEncoder;

//     // 🔥 LOGIN
//     @Transactional
//     public JwtAuthenticationResponse login(LoginRequest loginRequest) {

//         Authentication authentication = authenticationManager.authenticate(
//                 new UsernamePasswordAuthenticationToken(
//                         loginRequest.getEmail(),
//                         loginRequest.getPassword()
//                 )
//         );

//         SecurityContextHolder.getContext().setAuthentication(authentication);

//         String accessToken = tokenProvider.generateToken(authentication);
//         String refreshToken = tokenProvider.generateRefreshToken(loginRequest.getEmail());

//         Patient patient = patientRepository
//                 .findByEmail(loginRequest.getEmail())
//                 .orElseThrow(() -> new RuntimeException("Patient not found"));

//         return JwtAuthenticationResponse.builder()
//                 .accessToken(accessToken)
//                 .refreshToken(refreshToken)
//                 .email(patient.getEmail())
//                 .patientId(patient.getPatientId().toString()) // 🔥 IMPORTANT
//                 .role("PATIENT")
//                 .build();
//     }

//     // 🔥 REGISTER
//     @Transactional
//     public JwtAuthenticationResponse register(Patient patient, String password) {

//         if (credentialRepository.existsByEmail(patient.getEmail())) {
//             throw new RuntimeException("Email already exists");
//         }

//         Patient saved = patientRepository.save(patient);

//         PatientCredential credential = PatientCredential.builder()
//                 .patient(saved)
//                 .email(saved.getEmail())
//                 .passwordHash(passwordEncoder.encode(password))
//                 .isActive(true)
//                 .build();

//         credentialRepository.save(credential);

//         return login(new LoginRequest(saved.getEmail(), password));
//     }

//     // 🔥 REFRESH
//     public JwtAuthenticationResponse refreshToken(String refreshToken) {

//         String email = tokenProvider.getUsernameFromToken(refreshToken);

//         String newAccessToken = tokenProvider.generateTokenFromUsername(email);

//         Patient patient = patientRepository
//                 .findByEmail(email)
//                 .orElseThrow(() -> new RuntimeException("Patient not found"));

//         return JwtAuthenticationResponse.builder()
//                 .accessToken(newAccessToken)
//                 .refreshToken(refreshToken)
//                 .email(patient.getEmail())
//                 .patientId(patient.getPatientId().toString())
//                 .role("PATIENT")
//                 .build();
//     }
// }